-- Every change to bonus is one of the functions below, in one transaction.
-- Lock order, the same everywhere so that none can deadlock: the order row,
-- then the customer's bonus account.
--
-- Error codes: YM003 order not found or cannot change, YM005 the request is
-- not allowed, YM006 not enough bonus.

-- For functions that the customer may also run: the check comes later.
create function private.set_actor(actor uuid) returns void
language sql set search_path = '' as $$
  select set_config('request.jwt.claim.sub', coalesce(actor::text, ''), true)
$$;

create function private.act_as_admin(actor uuid) returns void
language plpgsql set search_path = '' as $$
begin
  perform set_config(
    'request.jwt.claim.sub', coalesce(actor::text, ''), true);
  if not private.is_admin() then
    raise exception 'admin only' using errcode = '42501';
  end if;
end
$$;

create function private.current_bonus_rule() returns public.bonus_rules
language sql stable set search_path = '' as $$
  select * from public.bonus_rules
  where effective_from <= now()
  order by effective_from desc, id desc
  limit 1
$$;

create function private.lock_bonus_account(owner uuid) returns void
language plpgsql set search_path = '' as $$
begin
  insert into public.bonus_accounts (user_id) values (owner)
  on conflict do nothing;
  perform 1 from public.bonus_accounts where user_id = owner for update;
end
$$;

create function private.bonus_balance(owner uuid) returns numeric
language sql stable set search_path = '' as $$
  select coalesce(
    (select b.balance from public.bonus_balances b where b.user_id = owner), 0)
$$;

create function private.insert_entry(
  owner uuid, kind text, amount numeric, expires timestamptz,
  related_order uuid, key text, note text, actor uuid, rule bigint)
returns bigint language sql set search_path = '' as $$
  insert into public.bonus_ledger (user_id, type, amount, expires_at,
    order_id, reason, rule_id, actor_id, idempotency_key)
  values (owner, kind, amount, expires, related_order, note, rule, actor, key)
  returning id
$$;

-- Takes "wanted" from the customer's lots that have not expired, the earliest
-- expiry first. Returns what no lot could give.
create function private.consume_lots(
  entry bigint, owner uuid, wanted numeric) returns numeric
language plpgsql set search_path = '' as $$
declare
  lot record;
  uncovered numeric := wanted;
  taken numeric;
begin
  for lot in
    select l.id, l.remaining from public.bonus_lots l
    where l.user_id = owner and not l.is_expired and l.remaining > 0
    order by l.expires_at, l.id
  loop
    exit when uncovered <= 0;
    taken := least(lot.remaining, uncovered);
    insert into public.bonus_lot_consumptions (ledger_id, lot_id, amount)
    values (entry, lot.id, -taken);
    uncovered := uncovered - taken;
  end loop;

  return uncovered;
end
$$;

-- A new lot first pays the debts, the oldest debt first.
create function private.settle_debts(owner uuid) returns void
language plpgsql set search_path = '' as $$
declare
  debt record;
begin
  for debt in
    select l.id, -l.amount + coalesce(sum(c.amount), 0) as uncovered
    from public.bonus_ledger l
    left join public.bonus_lot_consumptions c on c.ledger_id = l.id
    where l.user_id = owner and l.amount < 0
    group by l.id
    having -l.amount + coalesce(sum(c.amount), 0) > 0
    order by l.id
  loop
    perform private.consume_lots(debt.id, owner, debt.uncovered);
  end loop;
end
$$;

create function private.add_credit(
  owner uuid, kind text, amount numeric, expires timestamptz,
  related_order uuid, key text, note text, actor uuid, rule bigint default null)
returns bigint language plpgsql set search_path = '' as $$
declare
  entry bigint := private.insert_entry(
    owner, kind, amount, expires, related_order, key, note, actor, rule);
begin
  perform private.settle_debts(owner);

  return entry;
end
$$;

-- What the lots cannot cover stays as a debt on this row.
create function private.add_debit(
  owner uuid, kind text, amount numeric,
  related_order uuid, key text, note text, actor uuid)
returns bigint language plpgsql set search_path = '' as $$
declare
  entry bigint := private.insert_entry(
    owner, kind, amount, null, related_order, key, note, actor, null);
begin
  perform private.consume_lots(entry, owner, -amount);

  return entry;
end
$$;

-- 3% (or the current rate) of the money part only, as the rate stands now.
create function private.earn_for_order(done public.orders) returns void
language plpgsql set search_path = '' as $$
declare
  rule public.bonus_rules := private.current_bonus_rule();
  earned numeric := round(
    (done.subtotal_azn - done.bonus_applied) * rule.earn_percent / 100, 2);
begin
  -- A guest order earns nothing: bonus needs an account.
  if done.customer_id is null or earned <= 0 then return; end if;

  perform private.lock_bonus_account(done.customer_id);
  perform private.add_credit(done.customer_id, 'earn', earned,
    now() + make_interval(months => rule.valid_months), done.id,
    'earn:' || done.id, null, auth.uid(), rule.id);
end
$$;

-- Spent bonus returns as new lots. A lot that has not expired keeps its date;
-- an expired one is given 30 more days (docs/PLAN.md, 9.5).
create function private.refund_order_bonus(cancelled public.orders)
returns void language plpgsql set search_path = '' as $$
declare
  piece record;
begin
  for piece in
    select spend.id as spend_id, c.lot_id, -c.amount as amount,
      lot.expires_at
    from public.bonus_ledger spend
    join public.bonus_lot_consumptions c on c.ledger_id = spend.id
    join public.bonus_ledger lot on lot.id = c.lot_id
    where spend.order_id = cancelled.id and spend.type = 'spend'
    order by lot.expires_at, lot.id
  loop
    perform private.add_credit(cancelled.customer_id, 'refund', piece.amount,
      case when piece.expires_at > now()
        then piece.expires_at else now() + interval '30 days' end,
      cancelled.id, 'refund:' || piece.spend_id || ':' || piece.lot_id,
      null, auth.uid());
  end loop;
end
$$;

-- Takes back what the order earned. The part that has already expired is not
-- taken again: the customer lost it once. The row says so in its reason, and
-- is written even when nothing is taken. The balance may go negative.
create function private.clawback_order_bonus(cancelled public.orders)
returns void language plpgsql set search_path = '' as $$
declare
  lot public.bonus_lots;
  burnt numeric;
  taken numeric;
begin
  select l.* into lot from public.bonus_lots l
  where l.user_id = cancelled.customer_id and l.order_id = cancelled.id
    and l.type = 'earn';
  if not found then return; end if;

  select coalesce(sum(-c.amount), 0) into burnt
  from public.bonus_lot_consumptions c
  join public.bonus_ledger e on e.id = c.ledger_id
  where c.lot_id = lot.id and e.type = 'expire';

  taken := lot.granted - burnt - case when lot.is_expired then lot.remaining
    else 0 end;

  perform private.add_debit(cancelled.customer_id, 'clawback', -taken,
    cancelled.id, 'clawback:' || cancelled.id,
    case when taken < lot.granted then 'expired_part_not_taken' end,
    auth.uid());
end
$$;

create or replace function public.complete_order(target uuid, actor uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  perform private.act_as_staff(actor);
  perform private.set_order_status(target, 'completed');
  perform private.earn_for_order(
    (select o from public.orders o where o.id = target));
end
$$;

create or replace function public.cancel_order(target uuid, actor uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  before_status text;
  cancelled public.orders;
begin
  perform private.act_as_staff(actor);
  select o.status into before_status from public.orders o
  where o.id = target for update;
  perform private.set_order_status(target, 'cancelled');

  select * into cancelled from public.orders where id = target;
  if cancelled.customer_id is null then return; end if;

  perform private.lock_bonus_account(cancelled.customer_id);
  perform private.refund_order_bonus(cancelled);
  if before_status = 'completed' then
    perform private.clawback_order_bonus(cancelled);
  end if;
end
$$;

-- The customer pays part of an order with bonus. The actor is staff or the
-- customer who owns the order. Once per order, and before the order is
-- completed, because the earned bonus counts the money part.
create function public.apply_order_bonus(
  target uuid, actor uuid, amount numeric) returns void
language plpgsql security definer set search_path = '' as $$
declare
  chosen public.orders;
  limit_amount numeric;
begin
  perform private.set_actor(actor);
  select * into chosen from public.orders o where o.id = target for update;
  if not found then
    raise exception 'order not found' using errcode = 'YM003';
  end if;
  if not (private.is_staff() or coalesce(chosen.customer_id = actor, false))
  then
    raise exception 'only staff or the order owner' using errcode = '42501';
  end if;

  if chosen.customer_id is null or chosen.subtotal_azn is null
    or chosen.status not in ('new', 'confirmed') or chosen.bonus_applied > 0
    or amount is null or amount <= 0 or amount <> round(amount, 2)
  then
    raise exception 'bonus cannot be applied to this order'
      using errcode = 'YM005';
  end if;

  limit_amount := trunc(chosen.subtotal_azn
    * (private.current_bonus_rule()).max_spend_percent / 100, 2);
  if amount > limit_amount then
    raise exception 'bonus is over the limit of this order'
      using errcode = 'YM005';
  end if;

  perform private.lock_bonus_account(chosen.customer_id);
  if amount > private.bonus_balance(chosen.customer_id) then
    raise exception 'not enough bonus' using errcode = 'YM006';
  end if;

  perform private.add_debit(chosen.customer_id, 'spend', -amount, chosen.id,
    'spend:' || chosen.id, null, auth.uid());
  -- One statement, so the audit log gets one row.
  update public.orders set bonus_applied = amount,
    amount_due = subtotal_azn - amount
  where id = target;
end
$$;

-- A correction by an admin. "request_key" is made once per form, so that a
-- repeated request changes nothing. Returns the ledger row.
create function public.adjust_bonus(
  target_user uuid, actor uuid, amount numeric, reason text,
  request_key text) returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  key text := 'adjust:' || request_key;
  entry bigint;
begin
  perform private.act_as_admin(actor);
  if amount is null or amount = 0 or amount <> round(amount, 2)
    or coalesce(char_length(btrim(reason)), 0) < 3 or coalesce(request_key, '') = ''
  then
    raise exception 'amount, reason and request key are required'
      using errcode = 'YM005';
  end if;

  perform private.lock_bonus_account(target_user);
  select l.id into entry from public.bonus_ledger l
  where l.idempotency_key = key;
  if found then return entry; end if;

  if amount < 0 then
    return private.add_debit(target_user, 'adjust', amount, null, key,
      btrim(reason), actor);
  end if;

  return private.add_credit(target_user, 'adjust', amount,
    now() + make_interval(months => (private.current_bonus_rule()).valid_months),
    null, key, btrim(reason), actor);
end
$$;

-- Burns every lot that has expired. Run daily, and safe to run again.
create function public.expire_bonuses() returns integer
language plpgsql security definer set search_path = '' as $$
declare
  owner uuid;
  lot record;
  entry bigint;
  burnt integer := 0;
begin
  for owner in
    select distinct l.user_id from public.bonus_lots l
    where l.is_expired and l.remaining > 0 order by l.user_id
  loop
    perform private.lock_bonus_account(owner);

    -- Read again under the lock: a spend may have used the lot meanwhile.
    for lot in
      select l.id, l.remaining from public.bonus_lots l
      where l.user_id = owner and l.is_expired and l.remaining > 0
      order by l.id
    loop
      entry := private.insert_entry(owner, 'expire', -lot.remaining, null,
        null, 'expire:' || lot.id, null, null, null);
      insert into public.bonus_lot_consumptions (ledger_id, lot_id, amount)
      values (entry, lot.id, -lot.remaining);
      burnt := burnt + 1;
    end loop;
  end loop;

  return burnt;
end
$$;

-- These run only inside the functions above, with the owner's rights.
do $$
declare
  routine regprocedure;
begin
  for routine in
    select p.oid::regprocedure from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'private' and p.proname = any(array[
      'set_actor', 'act_as_admin', 'current_bonus_rule', 'lock_bonus_account',
      'bonus_balance', 'insert_entry', 'consume_lots', 'settle_debts',
      'add_credit', 'add_debit', 'earn_for_order', 'refund_order_bonus',
      'clawback_order_bonus'])
  loop
    execute format(
      'revoke execute on function %s from public, anon, authenticated',
      routine);
  end loop;
end
$$;

revoke execute on function public.apply_order_bonus(uuid, uuid, numeric),
  public.adjust_bonus(uuid, uuid, numeric, text, text),
  public.expire_bonuses()
from public, anon, authenticated;
grant execute on function public.apply_order_bonus(uuid, uuid, numeric),
  public.adjust_bonus(uuid, uuid, numeric, text, text),
  public.expire_bonuses()
to service_role;

-- 00:05 in Baku (UTC+4) every day. The job names are unique, so this
-- replaces itself if it is run again.
create extension if not exists pg_cron;
select cron.schedule(
  'expire-bonuses', '5 20 * * *', 'select public.expire_bonuses()');
