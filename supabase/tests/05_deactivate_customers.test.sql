begin;
select plan(13);

insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-0000-0000-0000000000d1', 'chief@off.example', now()),
  ('00000000-0000-0000-0000-0000000000d2', 'desk@off.example', now()),
  ('00000000-0000-0000-0000-0000000000d3', 'client@off.example', now());
update public.user_roles set role = 'admin'
where user_id = '00000000-0000-0000-0000-0000000000d1';
update public.user_roles set role = 'manager'
where user_id = '00000000-0000-0000-0000-0000000000d2';

create function pg_temp.person(n int) returns uuid language sql as $$
  select ('00000000-0000-0000-0000-0000000000d' || n)::uuid
$$;

set local role service_role;
select throws_ok(
  $$ select public.set_customer_active(pg_temp.person(3), pg_temp.person(2), false) $$,
  '42501', 'admin only', 'a manager cannot deactivate an account');
select throws_ok(
  $$ select public.set_customer_active(pg_temp.person(1), pg_temp.person(1), false) $$,
  'YM005', null, 'nobody deactivates their own account');
select throws_ok(
  $$ select public.set_customer_active(gen_random_uuid(), pg_temp.person(1), false) $$,
  'YM007', null, 'an unknown account is reported');
select lives_ok(
  $$ select public.set_customer_active(pg_temp.person(3), pg_temp.person(1), false) $$,
  'an admin deactivates an account');
reset role;

select results_eq(
  $$ select p.is_active, u.banned_until > now() + interval '50 years'
     from public.profiles p join auth.users u on u.id = p.id
     where p.id = pg_temp.person(3) $$,
  $$ values (false, true) $$, 'the account is off and cannot sign in');
select ok(
  exists (select 1 from public.admin_audit_log
    where entity = 'profiles' and entity_id = pg_temp.person(3)::text
      and actor_id = pg_temp.person(1)),
  'the change is in the audit log with its admin');

set local role authenticated;
set local request.jwt.claim.sub = '';
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000d2","role":"authenticated"}';
select results_eq(
  $$ select is_active from public.list_customers('client@off') $$,
  $$ values (false) $$, 'the list shows a deactivated account as off');
select is(
  (select count(*)::int from public.list_customers('@off.example', true)), 2,
  'the active filter leaves it out');
select is(
  (select count(*)::int from public.list_customers('@off.example')), 3,
  'without the filter it stays in the list');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000d3","role":"authenticated"}';
select throws_ok(
  $$ update public.profiles set is_active = true where id = pg_temp.person(3) $$,
  '42501', null, 'a customer cannot activate their own account');
reset role;

set local role service_role;
select lives_ok(
  $$ select public.set_customer_active(pg_temp.person(3), pg_temp.person(1), true) $$,
  'an admin activates it again');
reset role;
select results_eq(
  $$ select p.is_active, u.banned_until is null
     from public.profiles p join auth.users u on u.id = p.id
     where p.id = pg_temp.person(3) $$,
  $$ values (true, true) $$, 'and it can sign in again');

set local role anon;
select throws_ok(
  $$ select public.set_customer_active(pg_temp.person(3), pg_temp.person(1), false) $$,
  '42501', null, 'a visitor cannot call it');
reset role;

select * from finish();
rollback;
