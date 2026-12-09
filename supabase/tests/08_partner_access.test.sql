begin;
select plan(31);

-- d1 admin, d5 manager, d2 and d7 customers with bonus, d3 works for P1
-- (pays back 100%), d4 for P2 (50%), d6 is an ordinary customer.
insert into auth.users (id, email, email_confirmed_at)
select ('00000000-0000-0000-0000-0000000000c' || n)::uuid,
  'u' || n || '@access.example', now()
from generate_series(1, 7) n;
update public.user_roles set role = 'admin'
where user_id = '00000000-0000-0000-0000-0000000000c1';
update public.user_roles set role = 'manager'
where user_id = '00000000-0000-0000-0000-0000000000c5';

create function pg_temp.person(n int) returns uuid language sql as $$
  select ('00000000-0000-0000-0000-0000000000c' || n)::uuid
$$;
create function pg_temp.p1() returns uuid language sql as $$
  select '70000000-0000-0000-0000-0000000000b1'::uuid
$$;
create function pg_temp.p2() returns uuid language sql as $$
  select '70000000-0000-0000-0000-0000000000b2'::uuid
$$;
create function pg_temp.month() returns date language sql as $$
  select date_trunc('month', private.baku_today())::date
$$;
create function pg_temp.baku_day() returns date language sql as $$
  select private.baku_today()
$$;
create function pg_temp.month_end() returns date language sql as $$
  select (pg_temp.month() + interval '1 month')::date - 1
$$;

insert into public.partners (id, name, type, reimbursement_percent) values
  (pg_temp.p1(), 'Access Hotel', 'hotel', 100),
  (pg_temp.p2(), 'Access Cafe', 'restaurant', 50);
select public.add_partner_member(pg_temp.p1(), 'u3@access.example',
  pg_temp.person(1));
select public.add_partner_member(pg_temp.p2(), 'u4@access.example',
  pg_temp.person(1));
select public.adjust_bonus(pg_temp.person(2), pg_temp.person(1), 100, 'gift',
  'a-d2');
select public.adjust_bonus(pg_temp.person(7), pg_temp.person(1), 40, 'gift',
  'a-d7');

-- Spends: P1 gets 30 from d2 (Aysel Mammadova); P2 gets 20 from d7.
create function pg_temp.spend(worker int, customer int, amount numeric)
returns void language plpgsql as $$
declare
  request uuid;
  code text;
begin
  request := public.create_redemption(pg_temp.person(worker),
    public.get_customer_qr(pg_temp.person(customer)), amount,
    'k-' || worker || customer);
  code := public.show_redemption_code(request, pg_temp.person(customer));
  perform public.confirm_redemption(request, pg_temp.person(worker), code);
end
$$;
update public.profiles set full_name = 'Aysel Mammadova'
where id = pg_temp.person(2);
select pg_temp.spend(3, 2, 30);
select pg_temp.spend(4, 7, 20);

-- Reports
select results_eq(
  $$ select customer_name, amount, reimbursement_percent, reimbursement
     from public.partner_report(pg_temp.person(3), pg_temp.month(),
       pg_temp.month_end()) $$,
  $$ values ('Aysel M.'::text, 30.00::numeric, 100.00::numeric, 30.00::numeric) $$,
  'a partner report has its own spend and what is paid back');
select results_eq(
  $$ select amount, reimbursement_percent, reimbursement
     from public.partner_report(pg_temp.person(4), pg_temp.month(),
       pg_temp.month_end()) $$,
  $$ values (20.00::numeric, 50.00::numeric, 10.00::numeric) $$,
  'the other partner pays back half');
select is(
  (select count(*)::int from public.partner_report(
    pg_temp.person(3), (pg_temp.month() - interval '1 month')::date,
    pg_temp.month() - 1)),
  0, 'the month before is empty');
select is(
  (select count(*)::int from public.partner_report(
    pg_temp.person(3), (pg_temp.month() - interval '2 month')::date,
    pg_temp.month_end())),
  1, 'a period of three months holds the spend');
select is(
  (select count(*)::int from public.partner_report(
    pg_temp.person(3), pg_temp.baku_day(), pg_temp.baku_day())),
  1, 'a period of one day holds the spend of that day');
select is(
  (select count(*)::int from public.admin_partner_report(
    pg_temp.p2(), pg_temp.person(1), pg_temp.month(), pg_temp.month_end())),
  1, 'an admin reads the report of any partner');
select throws_ok(
  $$ select * from public.admin_partner_report(pg_temp.p1(), pg_temp.person(5),
    pg_temp.month(), pg_temp.month_end()) $$,
  '42501', null, 'a manager cannot');
select throws_ok(
  $$ select * from public.admin_partner_report(pg_temp.p1(), pg_temp.person(3),
    pg_temp.month(), pg_temp.month_end()) $$,
  '42501', null, 'and neither can a partner');
select throws_ok(
  $$ select * from public.partner_report(pg_temp.person(2), pg_temp.month(),
       pg_temp.month_end()) $$,
  '42501', null, 'a customer has no report');
select throws_ok(
  $$ select * from public.partner_report(pg_temp.person(3),
    pg_temp.month() - 400, pg_temp.month()) $$,
  'YM005', null, 'a period of more than a year is refused');
select throws_ok(
  $$ select * from public.partner_report(pg_temp.person(3),
    pg_temp.month() + 1, pg_temp.month()) $$,
  'YM005', null, 'the first day cannot come after the last');

-- The percentage of a past redemption stays when the partner changes it.
update public.partners set reimbursement_percent = 80 where id = pg_temp.p2();
select is(
  (select reimbursement from public.partner_report(
    pg_temp.person(4), pg_temp.month(), pg_temp.month_end())),
  10.00, 'a new percentage does not change a month that is over');

-- The month is cut in Baku time: 21:30 UTC on the last day is already the
-- first day of the next month there.
alter table public.redemption_requests disable trigger keep_facts;
update public.redemption_requests
set confirmed_at = (((pg_temp.month() + interval '1 month')::date - 1)::timestamp
  + interval '21 hours 30 minutes') at time zone 'UTC'
where partner_id = pg_temp.p1();
alter table public.redemption_requests enable trigger keep_facts;
select is(
  (select count(*)::int from public.partner_report(
    pg_temp.person(3), pg_temp.month(), pg_temp.month_end())),
  0, 'a spend after midnight in Baku is not in the old month');
select is(
  (select count(*)::int from public.partner_report(
    pg_temp.person(3), (pg_temp.month() + interval '1 month')::date,
    (pg_temp.month() + interval '2 month')::date - 1)),
  1, 'it is in the next month');

-- Access through the Data API. The functions above set the actor for the
-- transaction, so it is cleared: the claims below name the caller.
select set_config('request.jwt.claim.sub', '', true);
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000c3","role":"authenticated"}';
select throws_ok(
  $$ select count(*) from public.redemption_requests $$, '42501', null,
  'a worker cannot read the requests table');
select throws_ok(
  $$ select * from public.partner_report(pg_temp.person(3), pg_temp.month(),
       pg_temp.month_end()) $$,
  '42501', null, 'a worker cannot call the report function with the session');
select throws_ok(
  $$ select * from public.confirm_redemption(gen_random_uuid(),
    pg_temp.person(3), '000000') $$,
  '42501', null, 'nor confirm a code with the session');
select is(
  (select count(*)::int from public.partners), 0,
  'a worker does not read the partner list');
update public.partners set reimbursement_percent = 0;
select throws_ok(
  $$ select * from public.list_partner_members(pg_temp.p1()) $$, '42501', null,
  'a worker cannot list workers');
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000c1","role":"authenticated"}';
select lives_ok(
  $$ insert into public.partners (name, type, reimbursement_percent)
     values ('Admin Shop', 'shop', 90) $$,
  'an admin adds a partner');
select is(
  (select count(*)::int from public.list_partner_members(pg_temp.p1())), 1,
  'an admin lists the workers');
reset role;
select is(
  (select count(*)::int from public.partners where reimbursement_percent = 0),
  0, 'a worker cannot change a percentage');

set local role anon;
select throws_ok(
  $$ select * from public.partners $$, '42501', null,
  'a visitor cannot read partners');
select throws_ok(
  $$ select * from public.create_redemption(gen_random_uuid(), 'x', 1, 'k') $$,
  '42501', null, 'a visitor cannot create a request');
reset role;

select is(
  (select count(*)::int from public.admin_audit_log
   where entity = 'partners' and action = 'INSERT'
     and after ->> 'name' = 'Admin Shop'),
  1, 'a new partner is in the audit log');

-- Who may use the panel
select is(
  (select name from public.partner_context(pg_temp.person(3))), 'Access Hotel',
  'a worker finds their partner');
update public.partners set is_active = false where id = pg_temp.p1();
select throws_ok(
  $$ select * from public.partner_context(pg_temp.person(3)) $$, '42501', null,
  'a worker of an inactive partner has no panel');
update public.partners set is_active = true where id = pg_temp.p1();
update public.user_roles set role = 'customer'
where user_id = pg_temp.person(3);
select throws_ok(
  $$ select * from public.partner_context(pg_temp.person(3)) $$, '42501', null,
  'a membership without the partner role has no panel');
update public.user_roles set role = 'partner' where user_id = pg_temp.person(3);
select lives_ok(
  $$ select public.remove_partner_member(pg_temp.person(3), pg_temp.person(1)) $$,
  'an admin removes a worker');
select is(
  (select role::text from public.user_roles where user_id = pg_temp.person(3)),
  'customer', 'who is a customer again');
select throws_ok(
  $$ select * from public.partner_context(pg_temp.person(3)) $$, '42501', null,
  'and has no panel');

select * from finish();
rollback;
