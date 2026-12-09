-- Bonus model (docs/PLAN.md, 5 and 6).
--
-- The ledger is the only record of bonus. A positive row (earn, refund, a
-- positive adjust) is a "lot" that expires on its own date. A negative row
-- (spend, expire, clawback, a negative adjust) takes amounts from lots, and
-- bonus_lot_consumptions says which lot each amount came from. What is left
-- of a lot is its amount minus its consumptions. No balance is stored.
--
-- A negative row that no lot could cover is a debt. It is paid by lots that
-- arrive later (see settle_debts), so a debt and a spendable lot never exist
-- at the same time.

create table public.bonus_rules (
  id bigint generated always as identity primary key,
  earn_percent numeric(5, 2) not null check (earn_percent between 0 and 100),
  max_spend_percent numeric(5, 2) not null
    check (max_spend_percent between 0 and 100),
  valid_months smallint not null check (valid_months between 1 and 120),
  effective_from timestamptz not null default now(),
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now()
);

-- The first rule, as accepted in docs/PLAN.md (9.2 and 9.3).
insert into public.bonus_rules
  (earn_percent, max_spend_percent, valid_months, effective_from)
values (3, 100, 12, '2000-01-01');

-- Only here so that a transaction can lock one customer's bonus.
create table public.bonus_accounts (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Rows are never deleted: a customer with bonus history cannot be removed.
create table public.bonus_ledger (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete restrict,
  type text not null
    check (type in ('earn', 'spend', 'refund', 'expire', 'clawback', 'adjust')),
  amount numeric(12, 2) not null,
  -- Set on rows that add bonus. Earlier expiry is spent first.
  expires_at timestamptz,
  order_id uuid references public.orders (id) on delete restrict,
  -- The partner redemption table arrives later and adds its foreign key.
  redemption_id uuid,
  reason text,
  rule_id bigint references public.bonus_rules (id),
  actor_id uuid,
  idempotency_key text not null unique,
  created_at timestamptz not null default now(),
  constraint bonus_ledger_amount_check check (
    (type in ('earn', 'refund') and amount > 0 and expires_at is not null)
    or (type = 'adjust' and amount <> 0 and (amount < 0) = (expires_at is null))
    or (type in ('spend', 'expire') and amount < 0 and expires_at is null)
    -- A clawback of nothing is still written, to keep its reason.
    or (type = 'clawback' and amount <= 0 and expires_at is null)),
  constraint bonus_ledger_earn_order_check
    check (type <> 'earn' or order_id is not null),
  constraint bonus_ledger_adjust_reason_check
    check (
      type <> 'adjust' or coalesce(char_length(btrim(reason)), 0) >= 3)
);

-- "amount" is what was taken from the lot, so it is always negative.
create table public.bonus_lot_consumptions (
  id bigint generated always as identity primary key,
  ledger_id bigint not null references public.bonus_ledger (id)
    on delete restrict,
  lot_id bigint not null references public.bonus_ledger (id)
    on delete restrict,
  amount numeric(12, 2) not null check (amount < 0)
);

create index on public.bonus_ledger (user_id, created_at desc);
create index on public.bonus_ledger (order_id);
create index on public.bonus_ledger (expires_at) where amount > 0;
create index on public.bonus_lot_consumptions (ledger_id);
create index on public.bonus_lot_consumptions (lot_id);

-- The service role bypasses RLS, so only triggers can make these tables
-- append-only.
do $$
declare
  name text;
begin
  foreach name in array array[
    'bonus_rules', 'bonus_ledger', 'bonus_lot_consumptions'
  ] loop
    execute format(
      'create trigger append_only before update or delete on public.%I
       for each row execute function private.reject_change()', name);
    execute format(
      'create trigger no_truncate before truncate on public.%I
       for each statement execute function private.reject_change()', name);
  end loop;
end
$$;

create trigger audit after insert on public.bonus_rules
for each row execute function private.audit_row();

create view public.bonus_lots with (security_invoker = true) as
select l.id, l.user_id, l.type, l.order_id, l.created_at, l.expires_at,
  l.amount as granted,
  l.amount + coalesce(sum(c.amount), 0) as remaining,
  l.expires_at <= now() as is_expired
from public.bonus_ledger l
left join public.bonus_lot_consumptions c on c.lot_id = l.id
where l.amount > 0
group by l.id;

-- "balance" is what can be spent now: an expired lot is not counted even if
-- the daily job has not burnt it yet. It is negative while a debt is open.
create view public.bonus_balances with (security_invoker = true) as
select p.id as user_id,
  coalesce((select sum(b.amount) from public.bonus_ledger b
    where b.user_id = p.id), 0)
  - coalesce((select sum(o.remaining) from public.bonus_lots o
    where o.user_id = p.id and o.is_expired), 0) as balance,
  (select min(o.expires_at) from public.bonus_lots o
    where o.user_id = p.id and not o.is_expired and o.remaining > 0
  ) as next_expiry
from public.profiles p;

alter table public.bonus_rules enable row level security;
alter table public.bonus_accounts enable row level security;
alter table public.bonus_ledger enable row level security;
alter table public.bonus_lot_consumptions enable row level security;

revoke all on public.bonus_rules, public.bonus_accounts, public.bonus_ledger,
  public.bonus_lot_consumptions, public.bonus_lots, public.bonus_balances
from anon, authenticated, service_role;

-- Even the server key only reads. Every write goes through the functions in
-- the next migration, which run with the owner's rights.
grant select on public.bonus_rules, public.bonus_ledger,
  public.bonus_lot_consumptions, public.bonus_lots, public.bonus_balances
to service_role;
grant select on public.bonus_rules, public.bonus_lot_consumptions,
  public.bonus_lots, public.bonus_balances to authenticated;
-- The request key is internal.
grant select (id, user_id, type, amount, expires_at, order_id, redemption_id,
  reason, actor_id, created_at) on public.bonus_ledger to authenticated;
-- created_by is filled in by its default.
grant insert (earn_percent, max_spend_percent, valid_months, effective_from)
on public.bonus_rules to authenticated;

create policy bonus_rules_read on public.bonus_rules for select
to authenticated using (true);

create policy bonus_rules_admin_add on public.bonus_rules for insert
to authenticated
with check (
  private.is_admin() and created_by = auth.uid()
  and effective_from >= now() - interval '1 minute');

create policy bonus_ledger_read on public.bonus_ledger for select
to authenticated using (user_id = auth.uid() or private.is_staff());

create policy bonus_consumptions_read on public.bonus_lot_consumptions
for select to authenticated using (
  exists (select 1 from public.bonus_ledger l where l.id = ledger_id));
