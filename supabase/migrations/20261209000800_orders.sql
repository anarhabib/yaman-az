create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.profiles (id) on delete set null,
  contact_name text not null check (char_length(contact_name) between 2 and 80),
  phone text check (phone ~ '^\+?[0-9 ()-]{7,20}$'),
  email text check (
    char_length(email) <= 254 and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  departure_id uuid not null
    references public.tour_departures (id) on delete restrict,
  persons smallint not null check (persons between 1 and 30),
  status text not null default 'new'
    check (status in ('new', 'confirmed', 'completed', 'cancelled')),
  currency text not null check (currency in ('AZN', 'USD', 'EUR')),
  subtotal numeric(12, 2) not null check (subtotal > 0),
  -- A manager enters the rate when confirming a foreign currency order.
  exchange_rate numeric(10, 4) check (exchange_rate > 0),
  subtotal_azn numeric(12, 2) check (subtotal_azn > 0),
  bonus_applied numeric(12, 2) not null default 0 check (bonus_applied >= 0),
  amount_due numeric(12, 2) check (amount_due >= 0),
  payment_status text not null default 'unpaid'
    check (payment_status in ('unpaid', 'paid', 'refunded')),
  idempotency_key uuid not null unique,
  -- A keyed hash of the visitor's address, for the rate limit only.
  client_hash text not null,
  -- What was booked, as it read then: customers cannot read past departures,
  -- and a tour may be renamed later.
  tour_titles jsonb not null,
  start_date date not null,
  end_date date not null,
  created_at timestamptz not null default now(),
  -- The manager needs one way to reach the customer.
  constraint orders_contact_check
    check (phone is not null or email is not null)
);

create table public.order_status_history (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders (id) on delete cascade,
  from_status text,
  to_status text not null,
  actor_id uuid,
  created_at timestamptz not null default now()
);

-- Stays empty until online payment is added.
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete restrict,
  provider text not null,
  provider_ref text not null unique,
  amount numeric(12, 2) not null check (amount > 0),
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'failed', 'refunded')),
  created_at timestamptz not null default now()
);

create function private.phone_digits(phone text) returns text
language sql immutable set search_path = '' as $$
  select regexp_replace(phone, '[^0-9]', '', 'g')
$$;

-- One customer, however the number or the address is written.
create function private.contact_key(phone text, email text) returns text
language sql immutable set search_path = '' as $$
  select coalesce(private.phone_digits(phone), lower(email))
$$;

create index on public.orders (customer_id, created_at desc);
create index on public.orders (departure_id);
create index on public.orders (client_hash, created_at);
create index on public.orders (private.contact_key(phone, email), created_at);
create index on public.orders (lower(email)) where customer_id is null;
create index on public.order_status_history (order_id);
create index on public.payments (order_id);

create function private.record_order_status() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' or old.status is distinct from new.status then
    insert into public.order_status_history
      (order_id, from_status, to_status, actor_id)
    values (new.id, case when tg_op = 'UPDATE' then old.status end,
      new.status, auth.uid());
  end if;
  return null;
end
$$;

create trigger status_history after insert or update of status on public.orders
for each row execute function private.record_order_status();

-- New orders are not logged: the log is append-only and holds staff actions.
create trigger audit
after update of status, payment_status, exchange_rate, subtotal_azn,
  bonus_applied, amount_due or delete on public.orders
for each row execute function private.audit_row();

create function private.check_order_rate(client text, contact text)
returns void language plpgsql set search_path = '' as $$
declare
  since timestamptz := now() - interval '1 hour';
begin
  -- Parallel requests for one contact are counted one by one. The caller
  -- already holds the visitor's lock.
  perform pg_advisory_xact_lock(hashtext('order-contact:' || contact));

  if (select count(*) from public.orders o
      where o.client_hash = client and o.created_at > since) >= 10
    or (select count(*) from public.orders o
      where private.contact_key(o.phone, o.email) = contact
        and o.created_at > since) >= 5
  then
    raise exception 'too many orders' using errcode = 'YM001';
  end if;
end
$$;

-- The same booking sent again a moment later, under a new request key.
create function private.recent_twin(request public.orders) returns uuid
language sql set search_path = '' as $$
  select o.id from public.orders o
  where o.client_hash = request.client_hash
    and o.created_at > now() - interval '2 minutes'
    and o.status = 'new'
    and o.departure_id = request.departure_id
    and o.persons = request.persons
    and o.contact_name = request.contact_name
    and private.contact_key(o.phone, o.email)
      = private.contact_key(request.phone, request.email)
  limit 1
$$;

create function private.confirmed_account(address text) returns uuid
language sql stable set search_path = '' as $$
  select u.id from auth.users u
  join public.profiles p on p.id = u.id
  where lower(u.email) = lower(address) and u.email_confirmed_at is not null
  limit 1
$$;

-- Only the site's server may call this: it vouches for customer_id and
-- client_hash. Price and currency always come from the departure.
create function public.create_order(payload jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  request public.orders := jsonb_populate_record(null::public.orders, payload);
  departure public.tour_departures;
  created uuid;
begin
  -- A repeated request waits for the first one and gets the same order.
  perform pg_advisory_xact_lock(
    hashtext('order-key:' || request.idempotency_key));
  select o.id into created from public.orders o
  where o.idempotency_key = request.idempotency_key;
  if found then return created; end if;

  -- One visitor's requests are handled one by one, so a twin is seen.
  perform pg_advisory_xact_lock(
    hashtext('order-client:' || request.client_hash));
  created := private.recent_twin(request);
  if created is not null then return created; end if;

  perform private.check_order_rate(request.client_hash,
    private.contact_key(request.phone, request.email));

  select d.* into departure from public.tour_departures d
  where d.id = request.departure_id and d.start_date >= private.baku_today()
    and private.tour_is_public(d.tour_id);
  if not found then
    raise exception 'departure is not available' using errcode = 'YM002';
  end if;

  insert into public.orders (customer_id, contact_name, phone, email,
    departure_id, persons, currency, subtotal, exchange_rate, subtotal_azn,
    amount_due, idempotency_key, client_hash, tour_titles, start_date, end_date)
  select
    coalesce(request.customer_id, private.confirmed_account(request.email)),
    request.contact_name, request.phone, request.email, departure.id,
    request.persons, departure.currency, total.amount,
    case when departure.currency = 'AZN' then 1 end,
    case when departure.currency = 'AZN' then total.amount end,
    case when departure.currency = 'AZN' then total.amount end,
    request.idempotency_key, request.client_hash,
    coalesce((select jsonb_object_agg(t.locale, t.title)
      from public.tour_translations t where t.tour_id = departure.tour_id), '{}'),
    departure.start_date, departure.end_date
  from (select departure.price * request.persons as amount) total
  returning id into created;

  return created;
end
$$;

revoke execute on function public.create_order(jsonb)
from public, anon, authenticated;
grant execute on function public.create_order(jsonb) to service_role;

-- Guest orders move to an account once its owner has proved the address.
create function private.link_guest_orders() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.orders set customer_id = new.id
  where customer_id is null and lower(email) = lower(new.email);
  return null;
end
$$;

-- Fires after on_auth_user_created (by name), so the profile already exists.
create trigger on_email_confirmed
after insert or update of email, email_confirmed_at on auth.users
for each row when (new.email_confirmed_at is not null)
execute function private.link_guest_orders();

alter table public.orders enable row level security;
alter table public.order_status_history enable row level security;
alter table public.payments enable row level security;

revoke all on public.orders, public.order_status_history, public.payments
from anon, authenticated;
grant select on public.orders, public.order_status_history, public.payments
to authenticated;
grant all on public.orders, public.order_status_history, public.payments
to service_role;

create policy orders_read on public.orders for select to authenticated
using (customer_id = auth.uid() or private.is_staff());

create policy order_history_staff_read on public.order_status_history
for select to authenticated using (private.is_staff());

create policy payments_staff_read on public.payments
for select to authenticated using (private.is_staff());
