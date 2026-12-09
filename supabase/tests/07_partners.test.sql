begin;
select plan(56);

-- d1 admin, d5 manager. Customers: d2 (bonus 100), d7 (bonus 40), d6 (will be
-- deactivated). Workers: d3 of P1 (pays back 100%), d4 of P2 (pays back 50%).
insert into auth.users (id, email, email_confirmed_at)
select ('00000000-0000-0000-0000-0000000000d' || n)::uuid,
  'u' || n || '@partner.example', now()
from generate_series(1, 7) n;
update public.user_roles set role = 'admin'
where user_id = '00000000-0000-0000-0000-0000000000d1';
update public.user_roles set role = 'manager'
where user_id = '00000000-0000-0000-0000-0000000000d5';
update public.profiles set full_name = 'Aysel  Mammadova'
where id = '00000000-0000-0000-0000-0000000000d2';
update public.profiles set full_name = 'Rauf'
where id = '00000000-0000-0000-0000-0000000000d7';

create function pg_temp.person(n int) returns uuid language sql as $$
  select ('00000000-0000-0000-0000-0000000000d' || n)::uuid
$$;
create function pg_temp.p1() returns uuid language sql as $$
  select '70000000-0000-0000-0000-0000000000a1'::uuid
$$;
create function pg_temp.p2() returns uuid language sql as $$
  select '70000000-0000-0000-0000-0000000000a2'::uuid
$$;
create function pg_temp.balance(n int) returns numeric language sql as $$
  select balance from public.bonus_balances where user_id = pg_temp.person(n)
$$;
create function pg_temp.qr(n int) returns text language sql as $$
  select public.get_customer_qr(pg_temp.person(n))
$$;
create function pg_temp.spends(n int) returns bigint language sql as $$
  select count(*) from public.bonus_ledger
  where user_id = pg_temp.person(n) and type = 'spend'
$$;

create temp table codes (label text primary key, code text);
create function pg_temp.show(label text, request uuid, customer int)
returns void language sql as $$
  insert into codes
  values (label, public.show_redemption_code(request, pg_temp.person(customer)))
$$;
-- A code that is not the one that was shown.
create function pg_temp.bad_code(label text) returns text language sql as $$
  select case when code = '000000' then '000001' else '000000' end
  from codes where codes.label = bad_code.label
$$;
create function pg_temp.good_code(label text) returns text language sql as $$
  select code from codes where codes.label = good_code.label
$$;
create function pg_temp.attempts(request uuid) returns int language sql as $$
  select attempts from public.redemption_requests where id = request
$$;
create function pg_temp.status(request uuid) returns text language sql as $$
  select status from public.redemption_requests where id = request
$$;
create temp table requests (label text primary key, id uuid);
create function pg_temp.req(label text) returns uuid language sql as $$
  select id from requests where requests.label = req.label
$$;
create function pg_temp.open(
  label text, worker int, token text, amount numeric, key text)
returns void language sql as $$
  insert into requests values (label,
    public.create_redemption(pg_temp.person(worker), token, amount, key))
$$;

insert into public.partners (id, name, type, reimbursement_percent) values
  (pg_temp.p1(), 'Test Hotel', 'hotel', 100),
  (pg_temp.p2(), 'Test Cafe', 'restaurant', 50);

select public.adjust_bonus(pg_temp.person(2), pg_temp.person(1), 100,
  'test gift', 'p-d2');
select public.adjust_bonus(pg_temp.person(7), pg_temp.person(1), 40,
  'test gift', 'p-d7');
select pg_temp.qr(n) from generate_series(2, 7) n;

-- Workers
select is(
  public.add_partner_member(pg_temp.p1(), ' U3@Partner.example ',
    pg_temp.person(1)),
  pg_temp.person(3), 'an admin adds a worker by e-mail, in any letter case');
select is(
  (select role::text from public.user_roles where user_id = pg_temp.person(3)),
  'partner', 'the worker gets the partner role');
select public.add_partner_member(pg_temp.p2(), 'u4@partner.example',
  pg_temp.person(1));
select throws_ok(
  $$ select public.add_partner_member(pg_temp.p1(), 'u5@partner.example',
    pg_temp.person(1)) $$,
  'YM005', null, 'a manager is never turned into a partner worker');
select throws_ok(
  $$ select public.add_partner_member(pg_temp.p2(), 'u3@partner.example',
    pg_temp.person(1)) $$,
  'YM005', null, 'a worker belongs to one partner only');
select throws_ok(
  $$ select public.add_partner_member(pg_temp.p1(), 'nobody@partner.example',
    pg_temp.person(1)) $$,
  'YM007', null, 'an unknown e-mail is refused');
select throws_ok(
  $$ select public.add_partner_member(pg_temp.p1(), 'u7@partner.example',
    pg_temp.person(5)) $$,
  '42501', null, 'a manager cannot add a worker');

-- Looking a customer up
select is(
  (select customer_name from public.partner_lookup(pg_temp.person(3),
    pg_temp.qr(2))),
  'Aysel M.', 'the partner sees a short name');
select is(
  (select available from public.partner_lookup(pg_temp.person(3),
    pg_temp.qr(2))),
  100.00, 'and what the customer can spend');
select throws_ok(
  $$ select * from public.partner_lookup(pg_temp.person(2), pg_temp.qr(7)) $$,
  '42501', null, 'a customer cannot look a code up');
select throws_ok(
  $$ select * from public.partner_lookup(pg_temp.person(3), 'x') $$,
  'YM007', null, 'an unknown code finds nobody');
select throws_ok(
  $$ select * from public.partner_lookup(pg_temp.person(3), pg_temp.qr(3)) $$,
  'YM005', null, 'a worker cannot use their own code');
update public.profiles set is_active = false where id = pg_temp.person(6);
select throws_ok(
  $$ select * from public.partner_lookup(pg_temp.person(3), pg_temp.qr(6)) $$,
  'YM007', null, 'a deactivated customer is not found');

-- A request holds nothing
select pg_temp.open('r1', 3, pg_temp.qr(2), 30, 'key-r1');
select is(
  pg_temp.balance(2), 100.00, 'the request spends nothing');
select is(
  pg_temp.spends(2)::int, 0, 'and writes no ledger row');
select is(
  public.create_redemption(pg_temp.person(3), pg_temp.qr(2), 30, 'key-r1'),
  pg_temp.req('r1'), 'the same request key gives the same request');
select is(
  (select count(*)::int from public.redemption_requests
   where partner_id = pg_temp.p1()), 1, 'and no second request');
select throws_ok(
  $$ select public.create_redemption(pg_temp.person(3), pg_temp.qr(2), 100.01,
    'key-big') $$,
  'YM006', null, 'more than the balance is refused');
select throws_ok(
  $$ select public.create_redemption(pg_temp.person(3), pg_temp.qr(2), 1.005,
    'key-frac') $$,
  'YM005', null, 'an amount with a third decimal is refused');
select throws_ok(
  $$ select public.create_redemption(pg_temp.person(4), pg_temp.qr(2), 5,
    'key-r1') $$,
  'YM005', null, 'another partner cannot reuse the key');
select is(
  (select outcome from public.confirm_redemption(pg_temp.req('r1'),
    pg_temp.person(3), '123456')),
  'not_shown', 'a code cannot be confirmed before the customer has seen it');

-- The code
select throws_ok(
  $$ select public.show_redemption_code(pg_temp.req('r1'), pg_temp.person(7)) $$,
  'YM003', null, 'another customer cannot ask for the code');
select throws_ok(
  $$ select public.show_redemption_code(pg_temp.req('r1'), pg_temp.person(3)) $$,
  'YM003', null, 'the partner cannot ask for the code');
select pg_temp.show('r1', pg_temp.req('r1'), 2);
select ok(
  (select code ~ '^[0-9]{6}$' from codes where label = 'r1'),
  'the code has six digits');
select ok(
  (select r.code_hash ~ '^[0-9a-f]{64}$' and r.code_hash <> c.code
   from public.redemption_requests r, codes c
   where r.id = pg_temp.req('r1') and c.label = 'r1'),
  'only a hash of it is kept');
select throws_ok(
  $$ select public.show_redemption_code(pg_temp.req('r1'), pg_temp.person(2)) $$,
  'YM005', null, 'the code is shown once');
select ok(
  (select code_shown from public.pending_redemptions(pg_temp.person(2))),
  'the customer sees that the request waits, and that the code was shown');
select is(
  (select count(*)::int from public.pending_redemptions(pg_temp.person(7))),
  0, 'another customer does not see it');

-- A wrong code keeps its try
select is(
  (select outcome || ':' || tries_left from public.confirm_redemption(
    pg_temp.req('r1'), pg_temp.person(3), pg_temp.bad_code('r1'))),
  'wrong_code:4', 'a wrong code is reported, with the tries that are left');
select is(
  pg_temp.attempts(pg_temp.req('r1')), 1,
  'and the try is kept: the failure does not undo it');

-- Another partner sees and changes nothing
select throws_ok(
  $$ select * from public.confirm_redemption(pg_temp.req('r1'),
    pg_temp.person(4), pg_temp.good_code('r1')) $$,
  'YM003', null, 'another partner cannot confirm the request');
select throws_ok(
  $$ select public.cancel_redemption(pg_temp.req('r1'), pg_temp.person(4)) $$,
  'YM003', null, 'nor cancel it');
select is(
  (select count(*)::int from public.partner_requests(pg_temp.person(4))),
  0, 'nor see it');
select is(
  (select count(*)::int from public.partner_requests(pg_temp.person(3))),
  1, 'its own partner sees it');

-- The right code spends once
select is(
  (select outcome from public.confirm_redemption(pg_temp.req('r1'),
    pg_temp.person(3), ' ' || pg_temp.good_code('r1') || ' ')),
  'confirmed', 'the right code confirms the request');
select is(pg_temp.balance(2), 70.00, 'and the bonus is spent');
select is(
  (select outcome from public.confirm_redemption(pg_temp.req('r1'),
    pg_temp.person(3), pg_temp.good_code('r1'))),
  'closed', 'the same request is not confirmed twice');
select is(pg_temp.spends(2)::int, 1, 'it spent bonus once');
select is(
  (select redemption_id from public.bonus_ledger
   where user_id = pg_temp.person(2) and type = 'spend'),
  pg_temp.req('r1'), 'the spend names its request');
select is(
  (select reason from public.bonus_ledger
   where user_id = pg_temp.person(2) and type = 'spend'),
  'Test Hotel', 'and the partner');

-- Five wrong tries lock the request, even for the right code
select pg_temp.open('r2', 3, pg_temp.qr(2), 10, 'key-r2');
select pg_temp.show('r2', pg_temp.req('r2'), 2);
select is(
  (select count(*)::int from (
    select (public.confirm_redemption(pg_temp.req('r2'), pg_temp.person(3),
      pg_temp.bad_code('r2'))).outcome as outcome
    from generate_series(1, 4)) tries
   where outcome = 'wrong_code'),
  4, 'four wrong codes are only wrong');
select is(
  (select outcome from public.confirm_redemption(pg_temp.req('r2'),
    pg_temp.person(3), pg_temp.bad_code('r2'))),
  'locked', 'the fifth locks the request');
select is(
  (select outcome from public.confirm_redemption(pg_temp.req('r2'),
    pg_temp.person(3), pg_temp.good_code('r2'))),
  'locked', 'and then even the right code is refused');
select is(pg_temp.attempts(pg_temp.req('r2')), 5, 'there are five tries, no more');
select is(pg_temp.balance(2), 70.00, 'a locked request spends nothing');

-- Time
alter table public.redemption_requests disable trigger keep_facts;
select pg_temp.open('r3', 3, pg_temp.qr(2), 10, 'key-r3');
select pg_temp.show('r3', pg_temp.req('r3'), 2);
update public.redemption_requests set expires_at = now() - interval '1 second'
where id = pg_temp.req('r3');
alter table public.redemption_requests enable trigger keep_facts;
select is(
  (select count(*)::int from public.pending_redemptions(pg_temp.person(2))),
  0, 'an expired request is not offered to the customer');
select is(
  (select outcome from public.confirm_redemption(pg_temp.req('r3'),
    pg_temp.person(3), pg_temp.good_code('r3'))),
  'expired', 'an expired request cannot be confirmed');
select is(pg_temp.status(pg_temp.req('r3')), 'expired', 'it is marked expired');
select pg_temp.open('r4', 3, pg_temp.qr(2), 10, 'key-r4');
alter table public.redemption_requests disable trigger keep_facts;
update public.redemption_requests set expires_at = now() - interval '1 second'
where id = pg_temp.req('r4');
alter table public.redemption_requests enable trigger keep_facts;
select throws_ok(
  $$ select public.show_redemption_code(pg_temp.req('r4'), pg_temp.person(2)) $$,
  'YM003', null, 'the code of an expired request is not shown');

-- Balance falls before the code is confirmed
select pg_temp.open('r5', 3, pg_temp.qr(2), 60, 'key-r5');
select pg_temp.show('r5', pg_temp.req('r5'), 2);
select public.adjust_bonus(pg_temp.person(2), pg_temp.person(1), -50,
  'take back', 'p-d2-down');
select is(
  (select outcome from public.confirm_redemption(pg_temp.req('r5'),
    pg_temp.person(3), pg_temp.good_code('r5'))),
  'not_enough', 'a request that the balance no longer covers is refused');
select is(pg_temp.status(pg_temp.req('r5')), 'cancelled', 'and closed');
select is(pg_temp.balance(2), 20.00, 'without spending anything');

-- A new request replaces the open one; the partner can cancel
select pg_temp.open('r6', 3, pg_temp.qr(2), 5, 'key-r6');
select pg_temp.open('r7', 3, pg_temp.qr(2), 6, 'key-r7');
select is(pg_temp.status(pg_temp.req('r6')), 'cancelled',
  'a new request replaces the open one');
select lives_ok(
  $$ select public.cancel_redemption(pg_temp.req('r7'), pg_temp.person(3)) $$,
  'a partner cancels its own request');
select is(pg_temp.status(pg_temp.req('r7')), 'cancelled', 'and it is cancelled');

-- The request cannot be edited or deleted
select throws_ok(
  $$ update public.redemption_requests set amount = 1
     where id = pg_temp.req('r6') $$,
  'YM005', null, 'a request that has ended never changes');
select throws_ok(
  $$ delete from public.redemption_requests $$,
  'P0001', 'redemption_requests is append-only',
  'a request cannot be deleted');

select * from finish();
rollback;
