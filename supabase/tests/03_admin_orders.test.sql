begin;
select plan(26);

insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-0000-0000-0000000000f1', 'chief@flow.example', now()),
  ('00000000-0000-0000-0000-0000000000f2', 'desk@flow.example', now()),
  ('00000000-0000-0000-0000-0000000000f3', 'client@flow.example', now());
update public.user_roles set role = 'admin'
where user_id = '00000000-0000-0000-0000-0000000000f1';
update public.user_roles set role = 'manager'
where user_id = '00000000-0000-0000-0000-0000000000f2';

insert into public.tours (id, slug, country_code, hotel_name, hotel_stars, status)
values ('50000000-0000-0000-0000-000000000001', 'f-tour', 'TR', 'H', 4,
  'published');
insert into public.tour_departures
  (id, tour_id, start_date, end_date, price, currency)
values
  ('60000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001',
   private.baku_today() + 5, private.baku_today() + 9, 100, 'AZN'),
  ('60000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000001',
   private.baku_today() + 5, private.baku_today() + 9, 700, 'EUR');

-- Order 1 is in AZN, order 2 in EUR, order 3 is cancelled at once.
insert into public.orders (id, contact_name, phone, departure_id, persons,
  currency, subtotal, subtotal_azn, idempotency_key, client_hash, tour_titles,
  start_date, end_date)
select ('70000000-0000-0000-0000-00000000000' || n)::uuid, 'Flow ' || n,
  '+994 50 111 000' || n, d.id, 2, d.currency, d.price * 2,
  case when d.currency = 'AZN' then d.price * 2 end,
  gen_random_uuid(), 'flow', '{}', d.start_date, d.end_date
from (values (1, 1), (2, 2), (3, 1)) as o(n, departure)
join public.tour_departures d
  on d.id = ('60000000-0000-0000-0000-00000000000' || o.departure)::uuid;

create function pg_temp.order_id(n int) returns uuid language sql as $$
  select ('70000000-0000-0000-0000-00000000000' || n)::uuid
$$;
create function pg_temp.person(n int) returns uuid language sql as $$
  select ('00000000-0000-0000-0000-0000000000f' || n)::uuid
$$;

set local role service_role;
select throws_ok(
  $$ select public.complete_order(pg_temp.order_id(1), pg_temp.person(2)) $$,
  'YM003', null, 'a new order cannot be completed at once');
select throws_ok(
  $$ select public.confirm_order(pg_temp.order_id(1), pg_temp.person(3)) $$,
  '42501', 'staff only', 'a customer cannot be named as the actor');
select throws_ok(
  $$ select public.cancel_order(pg_temp.order_id(1), null) $$,
  '42501', 'staff only', 'an action without an actor is rejected');
select throws_ok(
  $$ update public.orders set status = 'cancelled' $$, '42501', null,
  'the server key cannot update orders directly');

select throws_ok(
  $$ select public.confirm_order(pg_temp.order_id(2), pg_temp.person(2)) $$,
  'YM004', null, 'a EUR order needs a rate');
select throws_ok(
  $$ select public.confirm_order(pg_temp.order_id(2), pg_temp.person(2), 0) $$,
  'YM004', null, 'the rate must be positive');
select lives_ok(
  $$ select public.confirm_order(pg_temp.order_id(2), pg_temp.person(2), 1.9825) $$,
  'a manager confirms a EUR order with a rate');
select throws_ok(
  $$ select public.confirm_order(pg_temp.order_id(2), pg_temp.person(2), 5) $$,
  'YM003', null, 'a second confirmation cannot replace the rate');
select public.confirm_order(pg_temp.order_id(1), pg_temp.person(2), 9);
select results_eq(
  $$ select exchange_rate, subtotal_azn, amount_due from public.orders
     where client_hash = 'flow' and status = 'confirmed' order by id $$,
  $$ values
     (1.0000::numeric(10,4), 200.00::numeric(12,2), 200.00::numeric(12,2)),
     (1.9825::numeric(10,4), 2775.50::numeric(12,2), 2775.50::numeric(12,2)) $$,
  'the AZN amounts are stored; an AZN order ignores the given rate');

select lives_ok(
  $$ select public.complete_order(pg_temp.order_id(1), pg_temp.person(1)) $$,
  'an admin completes a confirmed order');
select lives_ok(
  $$ select public.cancel_order(pg_temp.order_id(1), pg_temp.person(2)) $$,
  'a completed order can be cancelled');
select throws_ok(
  $$ select public.confirm_order(pg_temp.order_id(1), pg_temp.person(2)) $$,
  'YM003', null, 'a cancelled order stays cancelled');
select public.cancel_order(pg_temp.order_id(3), pg_temp.person(2));
select throws_ok(
  $$ select public.cancel_order(pg_temp.order_id(3), pg_temp.person(2)) $$,
  'YM003', null, 'an order cannot be cancelled twice');
reset role;

select results_eq(
  $$ select to_status, actor_id from public.order_status_history
     where order_id = pg_temp.order_id(1) and from_status is not null
     order by id $$,
  $$ values ('confirmed', pg_temp.person(2)), ('completed', pg_temp.person(1)),
     ('cancelled', pg_temp.person(2)) $$,
  'the history names who made each change');
select is(
  (select count(*)::int from public.admin_audit_log
   where entity = 'orders' and entity_id = pg_temp.order_id(2)::text
     and actor_id = pg_temp.person(2)),
  1, 'the confirmation is one audit entry with its actor');

set local role authenticated;
set local request.jwt.claim.sub = '';
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000f2","role":"authenticated"}';
select throws_ok(
  $$ select public.cancel_order(pg_temp.order_id(2), pg_temp.person(1)) $$,
  '42501', null, 'a signed-in user cannot call the status functions');
select throws_ok(
  $$ update public.orders set status = 'completed' $$, '42501', null,
  'a manager cannot update orders directly');
select results_eq(
  $$ select email, role, order_count from public.list_customers('CLIENT@flow') $$,
  $$ values ('client@flow.example', null::public.app_role, 0::bigint) $$,
  'a manager searches customers but does not see roles');
update public.user_roles set role = 'admin'
where user_id in (pg_temp.person(2), pg_temp.person(3));
reset role;
select results_eq(
  $$ select role::text from public.user_roles
     where user_id in (pg_temp.person(2), pg_temp.person(3)) order by user_id $$,
  $$ values ('manager'), ('customer') $$, 'a manager cannot change any role');

set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000f3","role":"authenticated"}';
select throws_ok(
  $$ select * from public.list_customers() $$, '42501', 'staff only',
  'a customer cannot list customers');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000f1","role":"authenticated"}';
select results_eq(
  $$ select role::text from public.list_customers('client@flow') $$,
  $$ values ('customer') $$, 'an admin sees roles');
update public.user_roles set role = 'manager'
where user_id = pg_temp.person(3);
update public.user_roles set role = 'customer'
where user_id = pg_temp.person(1);
reset role;
select is(
  (select role::text from public.user_roles where user_id = pg_temp.person(3)),
  'manager', 'an admin changes a role');
select is(
  (select role::text from public.user_roles where user_id = pg_temp.person(1)),
  'admin', 'an admin cannot change their own role');
select ok(
  exists (select 1 from public.admin_audit_log
    where entity = 'user_roles' and entity_id = pg_temp.person(3)::text
      and actor_id = pg_temp.person(1)),
  'a role change is in the audit log');

set local role anon;
select throws_ok(
  $$ select public.confirm_order(pg_temp.order_id(2), pg_temp.person(2)) $$,
  '42501', null, 'a visitor cannot call the status functions');
select throws_ok(
  $$ select * from public.list_customers() $$, '42501', null,
  'a visitor cannot list customers');
reset role;

select * from finish();
rollback;
