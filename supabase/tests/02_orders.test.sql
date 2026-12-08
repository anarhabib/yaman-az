begin;
select plan(28);

-- A confirmed customer, another one, a manager and a not yet confirmed visitor.
insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-0000-0000-0000000000e1', 'buyer@test.example', now()),
  ('00000000-0000-0000-0000-0000000000e2', 'other@test.example', now()),
  ('00000000-0000-0000-0000-0000000000e3', 'boss@test.example', now()),
  ('00000000-0000-0000-0000-0000000000e4', 'later@test.example', null);
update public.user_roles set role = 'manager'
where user_id = '00000000-0000-0000-0000-0000000000e3';

insert into public.tours (id, slug, country_code, hotel_name, hotel_stars, status)
values
  ('20000000-0000-0000-0000-000000000001', 'o-open', 'TR', 'H', 4, 'published'),
  ('20000000-0000-0000-0000-000000000002', 'o-draft', 'TR', 'H', 4, 'draft');
insert into public.tour_translations (tour_id, locale, title) values
  ('20000000-0000-0000-0000-000000000001', 'az', 'Ad'),
  ('20000000-0000-0000-0000-000000000001', 'en', 'Name');
insert into public.tour_departures
  (id, tour_id, start_date, end_date, price, currency)
values
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001',
   private.baku_today() + 5, private.baku_today() + 9, 150.50, 'AZN'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001',
   private.baku_today() - 1, private.baku_today(), 100, 'AZN'),
  ('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000002',
   private.baku_today() + 5, private.baku_today() + 9, 100, 'AZN'),
  ('30000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000001',
   private.baku_today() + 20, private.baku_today() + 25, 700, 'EUR');

-- Builds a request; "changes" overrides single values.
create function pg_temp.request(key int, changes jsonb default '{}')
returns jsonb language sql as $$
  select jsonb_build_object(
    'idempotency_key', '40000000-0000-0000-0000-' || lpad(key::text, 12, '0'),
    'departure_id', '30000000-0000-0000-0000-000000000001',
    'persons', 2, 'contact_name', 'Guest', 'client_hash', 'client-' || key,
    'phone', '+994 50 000 ' || lpad(key::text, 4, '0')) || changes
$$;

select public.create_order(pg_temp.request(1,
  '{"subtotal":1,"currency":"USD","status":"completed",
    "email":"Later@test.example"}'));
select results_eq(
  $$ select subtotal, currency, amount_due, status, customer_id
     from public.orders where contact_name = 'Guest' $$,
  $$ values (301.00::numeric(12,2), 'AZN', 301.00::numeric(12,2), 'new',
     null::uuid) $$,
  'price, currency and status never come from the request');
select is(
  (select tour_titles from public.orders where contact_name = 'Guest'),
  '{"az":"Ad","en":"Name"}'::jsonb, 'the tour titles are kept with the order');
select results_eq(
  $$ select from_status, to_status from public.order_status_history h
     join public.orders o on o.id = h.order_id where o.contact_name = 'Guest' $$,
  $$ values (null::text, 'new') $$, 'the history starts with "new"');

select is(
  public.create_order(pg_temp.request(1, '{"persons":9}')),
  (select id from public.orders where contact_name = 'Guest'),
  'a repeated request returns the first order');
select is(
  (select count(*)::int from public.orders where contact_name = 'Guest'), 1,
  'a repeated request adds no second order');

-- A second send that lost its key: same visitor, same booking.
select is(
  public.create_order(pg_temp.request(6,
    '{"client_hash":"client-1","phone":"+994500000001"}')),
  (select id from public.orders where contact_name = 'Guest'),
  'the same booking sent again at once is not saved twice');
select isnt(
  public.create_order(pg_temp.request(7, '{"client_hash":"client-1",
    "phone":"+994500000001","persons":3,"contact_name":"Bigger"}')),
  (select id from public.orders where contact_name = 'Guest'),
  'a different booking from the same visitor is saved');

select lives_ok(
  $$ select public.create_order(pg_temp.request(8,
     '{"phone":null,"email":"mail@test.example","contact_name":"Mail"}')) $$,
  'an email address is enough without a phone');
select throws_ok(
  $$ select public.create_order(pg_temp.request(9, '{"phone":null}')) $$,
  '23514', null, 'an order without any contact is rejected');

select public.create_order(pg_temp.request(2,
  '{"contact_name":"Euro","departure_id":"30000000-0000-0000-0000-000000000004"}'));
select results_eq(
  $$ select subtotal, exchange_rate, subtotal_azn, amount_due
     from public.orders where contact_name = 'Euro' $$,
  $$ values (1400.00::numeric(12,2), null::numeric(10,4), null::numeric(12,2),
     null::numeric(12,2)) $$,
  'a foreign currency order waits for the manager''s rate');

select throws_ok(
  $$ select public.create_order(pg_temp.request(3,
     '{"departure_id":"30000000-0000-0000-0000-000000000002"}')) $$,
  'YM002', null, 'a past departure cannot be ordered');
select throws_ok(
  $$ select public.create_order(pg_temp.request(4,
     '{"departure_id":"30000000-0000-0000-0000-000000000003"}')) $$,
  'YM002', null, 'a draft tour cannot be ordered');
select throws_ok(
  $$ select public.create_order(pg_temp.request(5, '{"persons":31}')) $$,
  '23514', null, 'too many persons are rejected');

-- Five orders from one phone, written differently each time, are the limit.
select public.create_order(pg_temp.request(10 + n,
  jsonb_build_object('phone', '+99455' || repeat(' ', n) || '1112233',
    'contact_name', 'Repeat')))
from generate_series(0, 4) n;
select throws_ok(
  $$ select public.create_order(pg_temp.request(20,
     '{"phone":"994551112233"}')) $$,
  'YM001', null, 'one phone cannot order without end');
select public.create_order(pg_temp.request(30 + n,
  '{"client_hash":"one-visitor","contact_name":"Bulk"}'))
from generate_series(0, 9) n;
select throws_ok(
  $$ select public.create_order(pg_temp.request(50,
     '{"client_hash":"one-visitor"}')) $$,
  'YM001', null, 'one visitor cannot order without end');
select lives_ok(
  $$ select public.create_order(pg_temp.request(39,
     '{"client_hash":"one-visitor"}')) $$,
  'a retry still works after the limit is reached');

-- An address that is already confirmed is linked at once.
select public.create_order(pg_temp.request(60,
  '{"contact_name":"Known","email":"BUYER@test.example"}'));
select is(
  (select customer_id from public.orders where contact_name = 'Known'),
  '00000000-0000-0000-0000-0000000000e1'::uuid,
  'an order with a confirmed address joins that account');

-- The guest's address was not confirmed when the first order was made.
update auth.users set email_confirmed_at = now()
where id = '00000000-0000-0000-0000-0000000000e4';
select is(
  (select customer_id from public.orders where contact_name = 'Guest'),
  '00000000-0000-0000-0000-0000000000e4'::uuid,
  'confirming the address links the earlier guest order');

set local role anon;
select throws_ok(
  $$ select * from public.orders $$, '42501', null,
  'a visitor cannot read orders');
select throws_ok(
  $$ select public.create_order('{}') $$, '42501', null,
  'a visitor cannot call create_order directly');

set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000e1","role":"authenticated"}';
select results_eq(
  $$ select contact_name from public.orders $$, $$ values ('Known') $$,
  'a customer sees only their own orders');
select throws_ok(
  $$ select public.create_order('{}') $$, '42501', null,
  'a customer cannot call create_order directly');
select throws_ok(
  $$ update public.orders set status = 'completed' $$, '42501', null,
  'a customer cannot change an order');
select is(
  (select count(*)::int from public.order_status_history), 0,
  'a customer cannot read the status history');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000e3","role":"authenticated"}';
select ok(
  (select count(*) from public.orders) > 1, 'a manager sees every order');
select throws_ok(
  $$ delete from public.tour_departures
     where id = '30000000-0000-0000-0000-000000000001' $$,
  '23503', null, 'a departure with orders cannot be deleted');
select throws_ok(
  $$ delete from public.tours
     where id = '20000000-0000-0000-0000-000000000001' $$,
  '23503', null, 'a tour with orders cannot be deleted');
reset role;

update public.orders set status = 'confirmed' where contact_name = 'Known';
select is(
  (select count(*)::int from public.order_status_history h
   join public.orders o on o.id = h.order_id where o.contact_name = 'Known'),
  2, 'a status change is added to the history');

select * from finish();
rollback;
