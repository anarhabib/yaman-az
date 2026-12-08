begin;
select plan(18);

-- Test users. The sign-up trigger makes them all customers.
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'admin@test.example'),
  ('00000000-0000-0000-0000-00000000000b', 'manager@test.example'),
  ('00000000-0000-0000-0000-00000000000c', 'customer@test.example');
update public.user_roles set role = 'admin'
where user_id = '00000000-0000-0000-0000-00000000000a';
update public.user_roles set role = 'manager'
where user_id = '00000000-0000-0000-0000-00000000000b';

-- Dates are relative to today so that these tests never go stale.
insert into public.tours (id, slug, country_code, hotel_name, hotel_stars, status)
values
  ('10000000-0000-0000-0000-000000000001', 't-upcoming', 'TR', 'H', 4, 'published'),
  ('10000000-0000-0000-0000-000000000002', 't-past', 'TR', 'H', 4, 'published'),
  ('10000000-0000-0000-0000-000000000003', 't-draft', 'TR', 'H', 4, 'draft');
insert into public.tour_departures (tour_id, start_date, end_date, price, currency)
select id::uuid, private.baku_today() + shift, private.baku_today() + shift,
  100, 'AZN'
from (values
  ('10000000-0000-0000-0000-000000000001', 0),
  ('10000000-0000-0000-0000-000000000001', -1),
  ('10000000-0000-0000-0000-000000000002', -1),
  ('10000000-0000-0000-0000-000000000003', 5)
) as d(id, shift);

select is(
  (select count(*)::int from pg_class c join pg_namespace n on n.oid = c.relnamespace
   where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity),
  0, 'every public table has row level security');

-- Anonymous visitor
set local role anon;
select results_eq(
  $$ select slug from public.tours where slug like 't-%' $$,
  $$ values ('t-upcoming') $$,
  'a visitor sees only published tours that have not passed');
select is(
  (select count(*)::int from public.tour_departures
   where tour_id = '10000000-0000-0000-0000-000000000001'),
  1, 'past departures are hidden');
select throws_ok(
  $$ update public.tours set hotel_name = 'x' $$, '42501', null,
  'a visitor cannot update tours');
select throws_ok(
  $$ select public.save_tour('{}'::jsonb) $$, '42501', null,
  'a visitor cannot call save_tour');
reset role;

-- Customer
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000c","role":"authenticated"}';
select throws_ok(
  $$ select public.save_tour('{}'::jsonb) $$, '42501', 'staff only',
  'a customer cannot save a tour');
select throws_ok(
  $$ insert into public.news (slug) values ('x') $$, '42501', null,
  'a customer cannot add news');
update public.user_roles set role = 'admin';
select is(
  (select role::text from public.user_roles), 'customer',
  'a customer cannot raise their own role');
select is(
  (select count(*)::int from public.admin_audit_log), 0,
  'a customer cannot read the audit log');
select throws_ok(
  $$ insert into storage.objects (bucket_id, name) values ('tour-images', 'x.jpg') $$,
  '42501', null, 'a customer cannot upload images');

-- Manager
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000b","role":"authenticated"}';
select lives_ok($$
  select public.save_tour('{"slug":"t-new","country_code":"TR","hotel_name":"H",
    "hotel_stars":5,"status":"draft","is_featured":false,
    "translations":[{"locale":"az","title":"Ad","summary":"","included":[],"excluded":[]}],
    "departures":[{"start_date":"2030-01-01","end_date":"2030-01-02","price":10,"currency":"AZN"}],
    "images":["a.jpg","b.jpg"]}'::jsonb)
$$, 'a manager can save a tour');
select is(
  (select count(*)::int from public.tour_images i join public.tours t on t.id = i.tour_id
   where t.slug = 't-new'), 2, 'the images are saved with it');
update public.user_roles set role = 'admin';
select is(
  (select role::text from public.user_roles), 'manager',
  'a manager cannot change roles');
reset role;

-- Audit log
select is(
  (select actor_id from public.admin_audit_log
   where entity = 'tours' and after ->> 'slug' = 't-new'),
  '00000000-0000-0000-0000-00000000000b'::uuid,
  'the change is logged with the person who made it');
select throws_ok(
  $$ update public.admin_audit_log set action = 'x' $$,
  'admin_audit_log is append-only', 'the log cannot be edited');
select throws_ok(
  $$ delete from public.admin_audit_log $$,
  'admin_audit_log is append-only', 'the log cannot be deleted');

set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}';
select ok(
  (select count(*) from public.admin_audit_log) > 0, 'an admin can read the log');
select lives_ok($$
  update public.user_roles set role = 'manager'
  where user_id = '00000000-0000-0000-0000-00000000000c'
$$, 'an admin can change a role');

select * from finish();
rollback;
