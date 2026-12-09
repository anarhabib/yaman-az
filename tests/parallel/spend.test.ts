import { randomUUID } from 'node:crypto';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { assertOk, createAdminClient } from '../../scripts/admin-client.mjs';
import { createUserWithRole } from '../../scripts/user-service.mjs';

// Needs the local database. The bonus rows of these users can never be
// deleted (the ledger is append-only), so `npm run db:reset` clears them.
process.loadEnvFile('.env');

const database = createAdminClient();
const REQUESTS = 8;
const ROUNDS = 5;

let adminId: string;
let tourId: string;
let departureId: string;

async function createCustomer(balance: number) {
  const customerId = await createUserWithRole(database, {
    email: `parallel-${randomUUID()}@example.com`,
    password: `Aa1!${randomUUID()}`,
    role: 'customer',
  });
  const adjusted = await database.rpc('adjust_bonus', {
    target_user: customerId,
    actor: adminId,
    amount: balance,
    reason: 'parallel test',
    request_key: randomUUID(),
  });
  assertOk(adjusted, 'give bonus');

  return customerId;
}

// A confirmed order of 500 AZN. Contact and visitor are unique, so that the
// rate limit of create_order does not apply.
async function createOrder(customerId: string) {
  const key = randomUUID();
  const created = await database.rpc('create_order', {
    payload: {
      idempotency_key: key,
      departure_id: departureId,
      customer_id: customerId,
      persons: 1,
      contact_name: 'Parallel test',
      email: `order-${key}@example.com`,
      client_hash: key,
    },
  });
  const orderId = assertOk(created, 'create order') as string;
  const confirmed = await database.rpc('confirm_order', {
    target: orderId,
    actor: adminId,
  });
  assertOk(confirmed, 'confirm order');

  return orderId;
}

function applyBonus(orderId: string, amount: number) {
  return database.rpc('apply_order_bonus', {
    target: orderId,
    actor: adminId,
    amount,
  });
}

async function readBalance(customerId: string) {
  const row = await database
    .from('bonus_balances')
    .select('balance')
    .eq('user_id', customerId)
    .single();

  return Number(assertOk(row, 'read balance').balance);
}

async function countSpends(customerId: string) {
  const rows = await database
    .from('bonus_ledger')
    .select('id')
    .eq('user_id', customerId)
    .eq('type', 'spend');

  return assertOk(rows, 'read spends').length;
}

async function createDeparture() {
  const tour = await database
    .from('tours')
    .insert({
      slug: `parallel-${randomUUID()}`,
      country_code: 'TR',
      hotel_name: 'Parallel',
      hotel_stars: 3,
      status: 'published',
    })
    .select('id')
    .single();
  tourId = assertOk(tour, 'create tour').id;

  const departure = await database
    .from('tour_departures')
    .insert({
      tour_id: tourId,
      start_date: '2099-01-01',
      end_date: '2099-01-05',
      price: 500,
      currency: 'AZN',
    })
    .select('id')
    .single();

  return assertOk(departure, 'create departure').id as string;
}

beforeAll(async () => {
  adminId = await createUserWithRole(database, {
    email: `parallel-admin-${randomUUID()}@example.com`,
    password: `Aa1!${randomUUID()}`,
    role: 'admin',
  });
  departureId = await createDeparture();
});

// Published only while the test runs, so the public catalogue stays as it was.
afterAll(async () => {
  const hidden = await database
    .from('tours')
    .update({ status: 'draft' })
    .eq('id', tourId);
  assertOk(hidden, 'hide tour');
});

function expectOneSuccess(
  results: { error: { code: string } | null }[],
  code: string,
) {
  const failed = results.filter((result) => result.error);

  expect(results.length - failed.length).toBe(1);
  expect(failed.every((result) => result.error?.code === code)).toBe(true);
}

// Many orders, one balance: the account lock lets only one spend it.
async function raceOrdersForOneBalance() {
  const customerId = await createCustomer(100);
  const orders = await Promise.all(
    Array.from({ length: REQUESTS }, () => createOrder(customerId)),
  );

  const results = await Promise.all(
    orders.map((orderId) => applyBonus(orderId, 100)),
  );

  expectOneSuccess(results, 'YM006');
  expect(await readBalance(customerId)).toBe(0);
  expect(await countSpends(customerId)).toBe(1);
}

async function raceOneOrder() {
  const customerId = await createCustomer(500);
  const orderId = await createOrder(customerId);

  const results = await Promise.all(
    Array.from({ length: REQUESTS }, () => applyBonus(orderId, 50)),
  );

  expectOneSuccess(results, 'YM005');
  expect(await readBalance(customerId)).toBe(450);
  expect(await countSpends(customerId)).toBe(1);
}

async function repeat(times: number, run: () => Promise<void>) {
  for (let round = 0; round < times; round += 1) await run();
}

describe('spending bonus in parallel', () => {
  it('lets only one of many orders spend the same balance', () =>
    repeat(ROUNDS, raceOrdersForOneBalance));

  it('spends bonus on one order only once', () => repeat(ROUNDS, raceOneOrder));
});
