begin;
select plan(10);

-- Two customers, registered with sign-up data. The second one sends bad values.
insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-0000-0000-0000000000d1', 'first@test.example',
   '{"full_name":" Aysel ","phone":"+994 50 123 45 67","locale":"ru"}'),
  ('00000000-0000-0000-0000-0000000000d2', 'second@test.example',
   jsonb_build_object('full_name', repeat('x', 200), 'phone', 'abc',
     'locale', 'de', 'role', 'admin'));

select results_eq(
  $$ select full_name, phone, locale from public.profiles
     where id = '00000000-0000-0000-0000-0000000000d1' $$,
  $$ values ('Aysel', '+994 50 123 45 67', 'ru') $$,
  'sign-up data fills the profile');
select results_eq(
  $$ select char_length(full_name), phone, locale from public.profiles
     where id = '00000000-0000-0000-0000-0000000000d2' $$,
  $$ values (80, null::text, 'az') $$,
  'bad sign-up values are cut or dropped');
select is(
  (select role::text from public.user_roles
   where user_id = '00000000-0000-0000-0000-0000000000d2'),
  'customer', 'a role sent at sign-up is ignored');

-- The first customer
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000d1","role":"authenticated"}';
select results_eq(
  $$ select id from public.profiles $$,
  $$ values ('00000000-0000-0000-0000-0000000000d1'::uuid) $$,
  'a customer reads only their own profile');
select lives_ok(
  $$ update public.profiles set full_name = 'Aysel M', phone = null $$,
  'a customer updates their own profile');
-- Row level security hides the row, so this changes nothing without an error.
update public.profiles set full_name = 'Hacked'
where id = '00000000-0000-0000-0000-0000000000d2';
select throws_ok(
  $$ update public.profiles set phone = 'abc' $$, '23514', null,
  'a malformed phone is rejected');
select throws_ok(
  $$ update public.profiles set id = gen_random_uuid() $$, '42501', null,
  'a customer cannot move their profile to another id');
update public.user_roles set role = 'admin'
where user_id = '00000000-0000-0000-0000-0000000000d1';
select throws_ok(
  $$ insert into public.user_roles (user_id, role)
     values ('00000000-0000-0000-0000-0000000000d2', 'admin') $$,
  '42501', null, 'a customer cannot add a role');
reset role;

select is(
  (select full_name from public.profiles
   where id = '00000000-0000-0000-0000-0000000000d2'),
  repeat('x', 80), 'another customer''s profile was not changed');
select is(
  (select role::text from public.user_roles
   where user_id = '00000000-0000-0000-0000-0000000000d1'),
  'customer', 'a customer cannot raise their own role');

select * from finish();
rollback;
