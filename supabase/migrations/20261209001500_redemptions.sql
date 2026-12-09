-- Spending bonus at a partner (docs/PLAN.md, 6). A partner reads the customer's
-- QR and asks for an amount. The customer then opens the cabinet, asks for a
-- code and says it aloud, and the partner types it. Only then is bonus spent.
--
-- The code is made when the customer asks for it, is shown once and is kept
-- as a salted hash. A request lives 5 minutes, and a wrong code is tried at
-- most 5 times.
--
-- Error codes: YM003 request not found, YM005 not allowed, YM006 not enough
-- bonus, YM007 customer not found. Confirming a code does not raise on a
-- wrong code: the failed try must be kept, and an exception would undo it.
--
-- Lock order, as for orders: the request row, then the customer's bonus
-- account. Nothing locks the account first and then a request.

create table public.redemption_requests (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.partners (id) on delete restrict,
  customer_id uuid not null references public.profiles (id)
    on delete restrict,
  -- The partner worker who made the request.
  created_by uuid not null references public.profiles (id) on delete restrict,
  amount numeric(12, 2) not null check (amount > 0),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'cancelled', 'expired', 'locked')),
  code_hash text,
  code_shown_at timestamptz,
  attempts smallint not null default 0 check (attempts between 0 and 5),
  expires_at timestamptz not null default now() + interval '5 minutes',
  -- The partner's percentage when the request was made.
  reimbursement_percent numeric(5, 2) not null
    check (reimbursement_percent between 0 and 100),
  idempotency_key text not null unique,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz,
  constraint redemption_confirmed_check check (
    (status = 'confirmed') = (confirmed_at is not null)
    and (status <> 'confirmed' or code_hash is not null))
);

create index on public.redemption_requests (partner_id, confirmed_at)
where status = 'confirmed';
create index on public.redemption_requests (customer_id, status);

-- Left open by 05: a spend now points to the request that made it.
alter table public.bonus_ledger
  add constraint bonus_ledger_redemption_id_fkey
  foreign key (redemption_id) references public.redemption_requests (id)
  on delete restrict;
create index on public.bonus_ledger (redemption_id)
where redemption_id is not null;

-- Only the status, the code, the tries and the time of confirmation change,
-- and a request that has ended never changes again.
create function private.keep_request_facts() returns trigger
language plpgsql set search_path = '' as $$
begin
  if old.status <> 'pending'
    or (new.partner_id, new.customer_id, new.created_by, new.amount,
      new.expires_at, new.reimbursement_percent, new.idempotency_key,
      new.created_at)
    is distinct from (old.partner_id, old.customer_id, old.created_by,
      old.amount, old.expires_at, old.reimbursement_percent,
      old.idempotency_key, old.created_at)
  then
    raise exception 'redemption request cannot change' using errcode = 'YM005';
  end if;

  return new;
end
$$;

create trigger keep_facts before update on public.redemption_requests
for each row execute function private.keep_request_facts();
create trigger no_delete before delete on public.redemption_requests
for each row execute function private.reject_change();
create trigger no_truncate before truncate on public.redemption_requests
for each statement execute function private.reject_change();

alter table public.redemption_requests enable row level security;
-- Nobody reads the table through the Data API: a partner sees the requests
-- of its own through the functions below, and a customer the ones for them.
revoke all on public.redemption_requests from anon, authenticated, service_role;
grant select on public.redemption_requests to service_role;

create function private.hash_code(request uuid, code text) returns text
language sql immutable set search_path = '' as $$
  select encode(
    extensions.digest(request::text || ':' || coalesce(code, ''), 'sha256'),
    'hex')
$$;

-- Like add_debit, but the row also names the request. No limit of the order
-- applies here.
create function private.add_redemption_spend(
  request public.redemption_requests, note text, actor uuid) returns void
language plpgsql set search_path = '' as $$
declare
  entry bigint;
begin
  insert into public.bonus_ledger (user_id, type, amount, reason, actor_id,
    idempotency_key, redemption_id)
  values (request.customer_id, 'spend', -request.amount, note, actor,
    'redeem:' || request.id, request.id)
  returning id into entry;

  perform private.consume_lots(entry, request.customer_id, request.amount);
end
$$;

-- What the partner may know of a customer: a short name and what they can
-- spend. The account id is never returned.
create function public.partner_lookup(actor uuid, lookup_token text)
returns table (customer_name text, available numeric)
language plpgsql security definer set search_path = '' as $$
declare
  mine uuid := private.require_partner(actor);
  found_id uuid;
  found_name text;
begin
  select p.id, p.full_name into found_id, found_name
  from public.customer_qr q join public.profiles p on p.id = q.user_id
  where q.token = lookup_token and p.is_active;
  if found_id is null then
    raise exception 'customer not found' using errcode = 'YM007';
  end if;
  if found_id = actor then
    raise exception 'own code' using errcode = 'YM005';
  end if;

  return query select private.mask_name(found_name),
    greatest(private.bonus_balance(found_id), 0);
end
$$;

-- The request holds nothing yet: no bonus is spent and no code exists. The
-- balance is only checked here to stop an obvious mistake; the real check is
-- made under the account lock when the code is confirmed.
create function public.create_redemption(
  actor uuid, lookup_token text, amount numeric, request_key text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  mine uuid := private.require_partner(actor);
  found_id uuid;
  request_id uuid;
  percent numeric;
begin
  if amount is null or amount <= 0 or amount <> round(amount, 2)
    or coalesce(request_key, '') = ''
  then
    raise exception 'amount and request key are required'
      using errcode = 'YM005';
  end if;

  select r.id into request_id from public.redemption_requests r
  where r.idempotency_key = request_key and r.partner_id = mine
    and r.created_by = actor;
  if found then return request_id; end if;

  select q.user_id into found_id from public.customer_qr q
  join public.profiles p on p.id = q.user_id
  where q.token = lookup_token and p.is_active;
  if found_id is null then
    raise exception 'customer not found' using errcode = 'YM007';
  end if;
  if found_id = actor then
    raise exception 'own code' using errcode = 'YM005';
  end if;
  if amount > private.bonus_balance(found_id) then
    raise exception 'not enough bonus' using errcode = 'YM006';
  end if;

  -- One open request per customer and partner: the new one replaces it.
  update public.redemption_requests r set status = 'cancelled'
  where r.partner_id = mine and r.customer_id = found_id
    and r.status = 'pending';

  select p.reimbursement_percent into percent from public.partners p
  where p.id = mine;
  insert into public.redemption_requests (partner_id, customer_id, created_by,
    amount, reimbursement_percent, idempotency_key)
  values (mine, found_id, actor, amount, percent, request_key)
  on conflict (idempotency_key) do nothing
  returning id into request_id;
  if request_id is null then
    raise exception 'request key is used' using errcode = 'YM005';
  end if;

  return request_id;
end
$$;

-- The customer asks for the code. It is made here, shown to them once, and
-- only its hash stays.
create function public.show_redemption_code(target uuid, actor uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare
  request public.redemption_requests;
  code text;
begin
  perform private.set_actor(actor);
  select * into request from public.redemption_requests r
  where r.id = target and r.customer_id = actor for update;
  if not found or request.status <> 'pending' or request.expires_at <= now()
  then
    raise exception 'request not found' using errcode = 'YM003';
  end if;
  if request.code_hash is not null then
    raise exception 'the code was shown already' using errcode = 'YM005';
  end if;

  code := lpad((('x' || encode(extensions.gen_random_bytes(4), 'hex'))::bit(32)
    ::bigint % 1000000)::text, 6, '0');
  update public.redemption_requests
  set code_hash = private.hash_code(request.id, code), code_shown_at = now()
  where id = request.id;

  return code;
end
$$;

-- The requests that wait for this customer.
create function public.pending_redemptions(actor uuid)
returns table (
  id uuid, partner_name text, amount numeric, expires_at timestamptz,
  code_shown boolean)
language sql stable security definer set search_path = '' as $$
  select r.id, p.name, r.amount, r.expires_at, r.code_hash is not null
  from public.redemption_requests r
  join public.partners p on p.id = r.partner_id
  where r.customer_id = actor and r.status = 'pending'
    and r.expires_at > now()
  order by r.created_at, r.id
$$;

-- The open requests of the worker's partner, so that a reload of the panel
-- loses nothing.
create function public.partner_requests(actor uuid)
returns table (
  id uuid, customer_name text, amount numeric, expires_at timestamptz,
  code_shown boolean, tries_left integer)
language plpgsql security definer set search_path = '' as $$
declare
  mine uuid := private.require_partner(actor);
begin
  return query
  select r.id, private.mask_name(c.full_name), r.amount, r.expires_at,
    r.code_hash is not null, 5 - r.attempts
  from public.redemption_requests r
  join public.profiles c on c.id = r.customer_id
  where r.partner_id = mine and r.status = 'pending' and r.expires_at > now()
  order by r.created_at, r.id;
end
$$;

create function public.cancel_redemption(target uuid, actor uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  mine uuid := private.require_partner(actor);
begin
  update public.redemption_requests r set status = 'cancelled'
  where r.id = target and r.partner_id = mine and r.status = 'pending';
  if not found then
    raise exception 'request not found' using errcode = 'YM003';
  end if;
end
$$;

-- Outcome: confirmed, wrong_code, locked (5 wrong tries), expired, closed
-- (it ended already), not_shown (the customer has not asked for the code),
-- not_enough (the balance fell after the request was made).
create function public.confirm_redemption(
  target uuid, actor uuid, code text)
returns table (outcome text, tries_left integer)
language plpgsql security definer set search_path = '' as $$
declare
  mine uuid := private.require_partner(actor);
  request public.redemption_requests;
  used smallint;
begin
  select * into request from public.redemption_requests r
  where r.id = target and r.partner_id = mine for update;
  if not found then
    raise exception 'request not found' using errcode = 'YM003';
  end if;

  if request.status <> 'pending' then
    return query select
      case request.status when 'locked' then 'locked' else 'closed' end, 0;
    return;
  end if;
  if request.expires_at <= now() then
    update public.redemption_requests set status = 'expired'
    where id = request.id;
    return query select 'expired'::text, 0;
    return;
  end if;
  if request.code_hash is null then
    return query select 'not_shown'::text, 5 - request.attempts;
    return;
  end if;

  update public.redemption_requests set attempts = attempts + 1
  where id = request.id returning attempts into used;
  if request.code_hash <> private.hash_code(request.id, btrim(code)) then
    if used >= 5 then
      update public.redemption_requests set status = 'locked'
      where id = request.id;
    end if;
    return query select
      case when used >= 5 then 'locked' else 'wrong_code' end, 5 - used;
    return;
  end if;

  perform private.lock_bonus_account(request.customer_id);
  if request.amount > private.bonus_balance(request.customer_id) then
    update public.redemption_requests set status = 'cancelled'
    where id = request.id;
    return query select 'not_enough'::text, 5 - used;
    return;
  end if;

  perform private.add_redemption_spend(request,
    (select p.name from public.partners p where p.id = mine), actor);
  update public.redemption_requests
  set status = 'confirmed', confirmed_at = now() where id = request.id;

  return query select 'confirmed'::text, 5 - used;
end
$$;

revoke execute on function private.hash_code(uuid, text),
  private.add_redemption_spend(public.redemption_requests, text, uuid),
  private.keep_request_facts() from public, anon, authenticated;
revoke execute on function public.partner_lookup(uuid, text),
  public.create_redemption(uuid, text, numeric, text),
  public.show_redemption_code(uuid, uuid), public.pending_redemptions(uuid),
  public.partner_requests(uuid), public.cancel_redemption(uuid, uuid),
  public.confirm_redemption(uuid, uuid, text)
from public, anon, authenticated;
grant execute on function public.partner_lookup(uuid, text),
  public.create_redemption(uuid, text, numeric, text),
  public.show_redemption_code(uuid, uuid), public.pending_redemptions(uuid),
  public.partner_requests(uuid), public.cancel_redemption(uuid, uuid),
  public.confirm_redemption(uuid, uuid, text)
to service_role;
