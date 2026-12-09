begin;
select plan(11);

insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-0000-0000-0000000000f1', 'one@qr.example', now()),
  ('00000000-0000-0000-0000-0000000000f2', 'two@qr.example', now());

create function pg_temp.person(n int) returns uuid language sql as $$
  select ('00000000-0000-0000-0000-0000000000f' || n)::uuid
$$;

set local role service_role;
create temp table first_token as
select public.get_customer_qr(pg_temp.person(1)) as token;
grant select on first_token to public;

select is(
  public.get_customer_qr(pg_temp.person(1)), (select token from first_token),
  'asking again returns the same token');
select is(
  (select count(*)::int from public.customer_qr
   where user_id = pg_temp.person(1)), 1, 'a customer has one row');
select isnt(
  public.get_customer_qr(pg_temp.person(2)), (select token from first_token),
  'two customers have different tokens');
select ok(
  public.renew_customer_qr(pg_temp.person(1)) <> (select token from first_token),
  'renewing gives a new token');
select is(
  public.get_customer_qr(pg_temp.person(1)),
  (select q.token from public.customer_qr q where q.user_id = pg_temp.person(1)),
  'the new token is the one that is kept');
select is(
  (select count(*)::int from public.customer_qr
   where token = (select token from first_token)), 0,
  'the old token no longer finds anyone');
reset role;

select ok(
  (select bool_and(token ~ '^[0-9a-f]{48}$'
    and position(replace(user_id::text, '-', '') in token) = 0
    and position(user_id::text in token) = 0)
   from public.customer_qr),
  'a token is random hex and has no account id in it');

set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000f2","role":"authenticated"}';
select throws_ok(
  $$ select count(*) from public.customer_qr $$, '42501', null,
  'a signed-in customer cannot read the table, not even their own row');
select throws_ok(
  $$ select public.get_customer_qr(pg_temp.person(1)) $$, '42501', null,
  'a signed-in customer cannot call the function');
reset role;

set local role anon;
select throws_ok(
  $$ select count(*) from public.customer_qr $$, '42501', null,
  'a visitor cannot read the table');
select throws_ok(
  $$ select public.renew_customer_qr(pg_temp.person(1)) $$, '42501', null,
  'a visitor cannot renew a code');
reset role;

select * from finish();
rollback;
