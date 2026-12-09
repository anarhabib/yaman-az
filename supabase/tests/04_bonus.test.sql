begin;
select plan(67);

-- e1 admin, e2 manager. Customers: e3 (earning and spending), e4 (FIFO and
-- expiry), e5 (debt), e6 (bonus that expired before the cancellation).
insert into auth.users (id, email, email_confirmed_at)
select ('00000000-0000-0000-0000-0000000000e' || n)::uuid,
  'u' || n || '@bonus.example', now()
from generate_series(1, 6) n;
update public.user_roles set role = 'admin'
where user_id = '00000000-0000-0000-0000-0000000000e1';
update public.user_roles set role = 'manager'
where user_id = '00000000-0000-0000-0000-0000000000e2';

insert into public.tours (id, slug, country_code, hotel_name, hotel_stars, status)
values ('50000000-0000-0000-0000-0000000000b1', 'b-tour', 'TR', 'H', 4,
  'published');
insert into public.tour_departures
  (id, tour_id, start_date, end_date, price, currency)
values ('60000000-0000-0000-0000-0000000000b1',
  '50000000-0000-0000-0000-0000000000b1',
  private.baku_today() + 5, private.baku_today() + 9, 100, 'AZN');

create function pg_temp.person(n int) returns uuid language sql as $$
  select ('00000000-0000-0000-0000-0000000000e' || n)::uuid
$$;
create function pg_temp.order_id(label text) returns uuid language sql as $$
  select md5(label)::uuid
$$;
-- A confirmed AZN order, as it is just before it is completed.
create function pg_temp.make_order(label text, owner uuid, price numeric)
returns void language sql as $$
  insert into public.orders (id, customer_id, contact_name, phone,
    departure_id, persons, status, currency, subtotal, exchange_rate,
    subtotal_azn, amount_due, idempotency_key, client_hash, tour_titles,
    start_date, end_date)
  values (md5(label)::uuid, owner, 'Bonus ' || label, '+994 50 222 0000',
    '60000000-0000-0000-0000-0000000000b1', 1, 'confirmed', 'AZN', price, 1,
    price, price, gen_random_uuid(), 'bonus', '{}',
    private.baku_today() + 5, private.baku_today() + 9)
$$;
-- A lot made directly, so that its dates can be chosen.
create function pg_temp.make_lot(
  owner uuid, key text, amount numeric, expires timestamptz)
returns void language sql as $$
  insert into public.bonus_ledger
    (user_id, type, amount, expires_at, reason, idempotency_key)
  values (owner, 'adjust', amount, expires, 'test lot', key)
$$;
create function pg_temp.balance(n int) returns numeric language sql as $$
  select balance from public.bonus_balances where user_id = pg_temp.person(n)
$$;

select pg_temp.make_order('a1', pg_temp.person(3), 1000);
select pg_temp.make_order('a2', pg_temp.person(3), 500);
select pg_temp.make_order('a3', pg_temp.person(3), 100);
select pg_temp.make_order('a4', pg_temp.person(3), 200);
select pg_temp.make_order('g1', null, 300);
select pg_temp.make_order('b1', pg_temp.person(4), 200);
select pg_temp.make_order('b2', pg_temp.person(4), 400);
select pg_temp.make_order('c1', pg_temp.person(5), 100);
select pg_temp.make_order('c2', pg_temp.person(5), 100);
select pg_temp.make_order('d1', pg_temp.person(6), 200);

-- e4: an expired lot, then three that expire later.
select pg_temp.make_lot(pg_temp.person(4), 'b-w', 100, now() - interval '1 day');
select pg_temp.make_lot(pg_temp.person(4), 'b-y', 50, now() + interval '5 days');
select pg_temp.make_lot(pg_temp.person(4), 'b-x', 50, now() + interval '10 days');
select pg_temp.make_lot(pg_temp.person(4), 'b-z', 50, now() + interval '20 days');

-- Earning: 3% of the money part, with the rule of the moment.
set local role service_role;
select lives_ok(
  $$ select public.complete_order(pg_temp.order_id('a1'), pg_temp.person(2)) $$,
  'completing an order earns bonus');
select results_eq(
  $$ select amount, expires_at = now() + interval '12 months',
       rule_id = (select r.id from public.bonus_rules r
         where r.effective_from <= now()
         order by r.effective_from desc, r.id desc limit 1)
     from public.bonus_ledger where idempotency_key = 'earn:' || pg_temp.order_id('a1') $$,
  $$ values (30.00::numeric(12,2), true, true) $$,
  '3% of 1000 AZN, valid 12 months, under the current rule');
select is(pg_temp.balance(3), 30.00, 'the earned bonus is the balance');
select throws_ok(
  $$ select public.complete_order(pg_temp.order_id('a1'), pg_temp.person(2)) $$,
  'YM003', null, 'completing twice earns nothing more');

select public.complete_order(pg_temp.order_id('g1'), pg_temp.person(2));
select is(
  (select count(*)::int from public.bonus_ledger
   where order_id = pg_temp.order_id('g1')),
  0, 'a guest order earns nothing');

-- Spending: part of an order is paid with bonus.
select lives_ok(
  $$ select public.apply_order_bonus(pg_temp.order_id('a2'), pg_temp.person(2), 20) $$,
  'bonus is applied to an order');
select results_eq(
  $$ select bonus_applied, amount_due from public.orders
     where id = pg_temp.order_id('a2') $$,
  $$ values (20.00::numeric(12,2), 480.00::numeric(12,2)) $$,
  'the order records the bonus and the money still due');
select is(pg_temp.balance(3), 10.00, 'the spent bonus leaves the balance');
select throws_ok(
  $$ select public.apply_order_bonus(pg_temp.order_id('a2'), pg_temp.person(2), 5) $$,
  'YM005', null, 'bonus is applied to an order only once');
select public.complete_order(pg_temp.order_id('a2'), pg_temp.person(2));
select is(
  (select amount from public.bonus_ledger
   where idempotency_key = 'earn:' || pg_temp.order_id('a2')),
  14.40, 'the earned bonus counts only the money part: 3% of 480');

-- A new rule applies from now on; what was written stays as it was.
reset role;
insert into public.bonus_rules
  (earn_percent, max_spend_percent, valid_months, effective_from)
values (5, 50, 12, now());
set local role service_role;
select throws_ok(
  $$ select public.apply_order_bonus(pg_temp.order_id('a3'), pg_temp.person(2), 51) $$,
  'YM005', null, 'the limit of the rule is enforced');
select throws_ok(
  $$ select public.apply_order_bonus(pg_temp.order_id('a3'), pg_temp.person(2), 30) $$,
  'YM006', null, 'bonus above the balance is refused');
select throws_ok(
  $$ select public.apply_order_bonus(pg_temp.order_id('a3'), pg_temp.person(2), -5) $$,
  'YM005', null, 'the amount must be positive');
select throws_ok(
  $$ select public.apply_order_bonus(pg_temp.order_id('a3'), pg_temp.person(4), 5) $$,
  '42501', 'only staff or the order owner',
  'a customer cannot apply bonus to another customer''s order');
select throws_ok(
  $$ select public.apply_order_bonus(pg_temp.order_id('a3'), null, 5) $$,
  '42501', 'only staff or the order owner', 'an action without an actor is refused');
select public.complete_order(pg_temp.order_id('a3'), pg_temp.person(2));
select results_eq(
  $$ select amount from public.bonus_ledger
     where user_id = pg_temp.person(3) and type = 'earn' order by id $$,
  $$ values (30.00::numeric(12,2)), (14.40::numeric(12,2)), (5.00::numeric(12,2)) $$,
  'the new rate applies to later orders only');

-- Cancelling a completed order: the spent bonus returns, the earned goes.
select lives_ok(
  $$ select public.cancel_order(pg_temp.order_id('a2'), pg_temp.person(2)) $$,
  'a completed order is cancelled');
select results_eq(
  $$ select r.amount, r.expires_at = l.expires_at
     from public.bonus_ledger r, public.bonus_ledger l
     where r.type = 'refund' and r.order_id = pg_temp.order_id('a2')
       and l.idempotency_key = 'earn:' || pg_temp.order_id('a1') $$,
  $$ values (20.00::numeric(12,2), true) $$,
  'the spent bonus returns with its old expiry');
select is(
  (select amount from public.bonus_ledger
   where idempotency_key = 'clawback:' || pg_temp.order_id('a2')),
  -14.40, 'the bonus earned by the order is taken back');
select is(pg_temp.balance(3), 35.00, 'balance: 29.40 + 20 - 14.40');

-- The customer spends their own bonus.
select lives_ok(
  $$ select public.apply_order_bonus(pg_temp.order_id('a4'), pg_temp.person(3), 10) $$,
  'a customer applies bonus to their own order');
select is(
  (select bonus_applied from public.orders where id = pg_temp.order_id('a4')),
  10.00, 'the order records it');

-- FIFO: the lot that expires first is spent first. An expired lot is not
-- spent, even though the daily job has not run.
select public.apply_order_bonus(pg_temp.order_id('b1'), pg_temp.person(2), 70);
select results_eq(
  $$ select lot.idempotency_key, -c.amount
     from public.bonus_lot_consumptions c
     join public.bonus_ledger spend on spend.id = c.ledger_id
     join public.bonus_ledger lot on lot.id = c.lot_id
     where spend.idempotency_key = 'spend:' || pg_temp.order_id('b1')
     order by c.id $$,
  $$ values ('b-y', 50.00::numeric(12,2)), ('b-x', 20.00::numeric(12,2)) $$,
  'the spend comes from the earliest expiry first');
select is(pg_temp.balance(4), 80.00, 'the expired lot is not in the balance');
select throws_ok(
  $$ select public.apply_order_bonus(pg_temp.order_id('b2'), pg_temp.person(2), 120) $$,
  'YM006', null, 'an expired lot cannot be spent');

-- The daily job burns what has expired, once.
select is(public.expire_bonuses(), 1, 'one expired lot is burnt');
select is(public.expire_bonuses(), 0, 'the job can run again safely');
select ok(
  pg_temp.balance(4) = (select sum(amount) from public.bonus_ledger
    where user_id = pg_temp.person(4)),
  'after the job the ledger sum is the balance');

-- A lot that expired before the cancellation is given 30 more days.
reset role;
alter table public.bonus_ledger disable trigger append_only;
update public.bonus_ledger set expires_at = now() - interval '1 day'
where idempotency_key = 'b-y';
alter table public.bonus_ledger enable trigger append_only;
set local role service_role;
select lives_ok(
  $$ select public.cancel_order(pg_temp.order_id('b1'), pg_temp.person(2)) $$,
  'an order with spent bonus is cancelled');
select results_eq(
  $$ select granted, expires_at from public.bonus_lots
     where user_id = pg_temp.person(4) and type = 'refund' order by granted desc $$,
  $$ values (50.00::numeric(12,2), now() + interval '30 days'),
     (20.00::numeric(12,2), now() + interval '10 days') $$,
  'a refund keeps a valid expiry; an expired one gets 30 days');
select is(pg_temp.balance(4), 150.00, 'all the spent bonus is back');

-- A debt: the earned bonus was spent, then the order was cancelled.
select public.complete_order(pg_temp.order_id('c1'), pg_temp.person(2));
select public.apply_order_bonus(pg_temp.order_id('c2'), pg_temp.person(2), 5);
select is(pg_temp.balance(5), 0.00, 'the earned bonus was spent');
select public.cancel_order(pg_temp.order_id('c1'), pg_temp.person(2));
select is(pg_temp.balance(5), -5.00, 'the balance goes negative');
select is(
  (select count(*)::int from public.bonus_lots
   where user_id = pg_temp.person(5) and remaining > 0),
  0, 'no lot is left to spend while the debt is open');
select throws_ok(
  $$ select public.adjust_bonus(pg_temp.person(5), pg_temp.person(2), 20, 'gift', 'k1') $$,
  '42501', 'admin only', 'only an admin adjusts bonus');
select throws_ok(
  $$ select public.adjust_bonus(pg_temp.person(5), pg_temp.person(1), 20, '  ', 'k1') $$,
  'YM005', null, 'an adjustment needs a reason');
select lives_ok(
  $$ select public.adjust_bonus(pg_temp.person(5), pg_temp.person(1), 20, 'gift', 'k1') $$,
  'an admin adds bonus');
select is(pg_temp.balance(5), 15.00, 'later bonus pays the debt first');
select is(
  public.adjust_bonus(pg_temp.person(5), pg_temp.person(1), 20, 'gift', 'k1'),
  (select id from public.bonus_ledger where idempotency_key = 'adjust:k1'),
  'a repeated adjustment returns the first one');
select is(pg_temp.balance(5), 15.00, 'and changes nothing');
select lives_ok(
  $$ select public.adjust_bonus(pg_temp.person(5), pg_temp.person(1), -100, 'fix', 'k2') $$,
  'an admin removes more than the balance');
select is(pg_temp.balance(5), -85.00, 'that leaves a debt');
select results_eq(
  $$ select type, reason, actor_id from public.bonus_ledger
     where idempotency_key like 'adjust:%' and user_id = pg_temp.person(5)
     order by id $$,
  $$ values ('adjust', 'gift', pg_temp.person(1)),
     ('adjust', 'fix', pg_temp.person(1)) $$,
  'an adjustment records its reason and its admin');

-- The part that expired is not taken back again.
select public.complete_order(pg_temp.order_id('d1'), pg_temp.person(2));
reset role;
alter table public.bonus_ledger disable trigger append_only;
update public.bonus_ledger set expires_at = now() - interval '1 day'
where idempotency_key = 'earn:' || pg_temp.order_id('d1');
alter table public.bonus_ledger enable trigger append_only;
set local role service_role;
select is(public.expire_bonuses(), 1, 'the expired earn is burnt');
select public.cancel_order(pg_temp.order_id('d1'), pg_temp.person(2));
select results_eq(
  $$ select amount, reason from public.bonus_ledger
     where user_id = pg_temp.person(6) and type = 'clawback' $$,
  $$ values (0.00::numeric(12,2), 'expired_part_not_taken') $$,
  'nothing is taken back for bonus that expired, and the row says why');
select is(pg_temp.balance(6), 0.00, 'and the balance does not go negative');

select throws_ok(
  $$ insert into public.bonus_ledger (user_id, type, amount, expires_at,
       order_id, idempotency_key)
     values (pg_temp.person(3), 'earn', 1, now(), pg_temp.order_id('a1'), 'x') $$,
  '42501', null, 'the server key cannot write the ledger directly');
select lives_ok(
  $$ select count(*) from public.bonus_ledger $$, 'the server key reads it');
reset role;

-- The history cannot be changed, even by the owner.
select throws_ok(
  $$ insert into public.bonus_ledger (user_id, type, amount, expires_at,
       order_id, idempotency_key)
     values (pg_temp.person(3), 'earn', 1, now(), pg_temp.order_id('a1'),
       'earn:' || pg_temp.order_id('a1')) $$,
  '23505', null, 'one earn per order, even if a function is bypassed');
select throws_ok(
  $$ update public.bonus_ledger set amount = 1 $$, 'P0001',
  'bonus_ledger is append-only', 'a ledger row cannot be updated');
select throws_ok(
  $$ delete from public.bonus_lot_consumptions $$, 'P0001',
  'bonus_lot_consumptions is append-only', 'a consumption cannot be deleted');
select throws_ok(
  $$ truncate public.bonus_ledger cascade $$, 'P0001',
  'bonus_ledger is append-only', 'the ledger cannot be truncated');
select throws_ok(
  $$ update public.bonus_rules set earn_percent = 10 $$, 'P0001',
  'bonus_rules is append-only', 'a rule cannot be changed');
select throws_ok(
  $$ insert into public.bonus_ledger (user_id, type, amount, idempotency_key)
     values (pg_temp.person(3), 'earn', 1, 'no-expiry') $$,
  '23514', null, 'a lot needs an expiry date');
select throws_ok(
  $$ insert into public.bonus_ledger (user_id, type, amount, idempotency_key)
     values (pg_temp.person(3), 'adjust', 5, 'no-reason') $$,
  '23514', null, 'an adjustment needs a reason, even if a function is bypassed');
select ok(
  exists (select 1 from cron.job
    where jobname = 'expire-bonuses' and schedule = '5 20 * * *'),
  'the expiry job is scheduled for 00:05 Baku time');

-- A customer sees only their own bonus.
set local role authenticated;
set local request.jwt.claim.sub = '';
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000e3","role":"authenticated"}';
select results_eq(
  $$ select distinct user_id from public.bonus_ledger $$,
  $$ values (pg_temp.person(3)) $$, 'a customer reads only their own ledger');
select results_eq(
  $$ select user_id, balance from public.bonus_balances $$,
  $$ values (pg_temp.person(3), 25.00::numeric) $$,
  'and only their own balance');
select throws_ok(
  $$ select idempotency_key from public.bonus_ledger $$, '42501', null,
  'the request key is hidden');
select throws_ok(
  $$ select public.apply_order_bonus(pg_temp.order_id('a3'), pg_temp.person(3), 1) $$,
  '42501', null, 'a customer cannot call the bonus functions');
select throws_ok(
  $$ insert into public.bonus_rules (earn_percent, max_spend_percent, valid_months)
     values (50, 100, 12) $$,
  '42501', null, 'a customer cannot add a rule');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000e2","role":"authenticated"}';
select is(
  (select count(distinct user_id)::int from public.bonus_ledger
   where user_id between pg_temp.person(3) and pg_temp.person(6)), 4,
  'a manager reads every customer''s ledger');
select throws_ok(
  $$ insert into public.bonus_rules (earn_percent, max_spend_percent, valid_months)
     values (50, 100, 12) $$,
  '42501', null, 'a manager cannot add a rule');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000e1","role":"authenticated"}';
select lives_ok(
  $$ insert into public.bonus_rules (earn_percent, max_spend_percent, valid_months)
     values (4, 80, 6) $$,
  'an admin adds a rule');
reset role;
select ok(
  exists (select 1 from public.admin_audit_log
    where entity = 'bonus_rules' and actor_id = pg_temp.person(1)),
  'the new rule is in the audit log with its admin');

set local role anon;
select throws_ok(
  $$ select * from public.bonus_ledger $$, '42501', null,
  'a visitor cannot read the ledger');
select throws_ok(
  $$ select public.expire_bonuses() $$, '42501', null,
  'a visitor cannot run the expiry job');
reset role;

select * from finish();
rollback;
