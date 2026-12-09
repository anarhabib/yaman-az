import { beforeAll, describe, expect, it } from 'vitest';

import {
  confirm,
  countOutcomes,
  countSpends,
  createCustomer,
  createPartner,
  createPerson,
  openRequest,
  otherCode,
  readBalance,
  readRequest,
} from './partner-steps';

const REQUESTS = 8;
const ROUNDS = 3;

let adminId: string;
let worker: { partnerId: string; workerId: string };
let otherWorker: { partnerId: string; workerId: string };

beforeAll(async () => {
  adminId = await createPerson('admin');
  worker = await createPartner(adminId);
  otherWorker = await createPartner(adminId);
});

async function repeat(times: number, run: () => Promise<void>) {
  for (let round = 0; round < times; round += 1) await run();
}

// The same request, confirmed by many calls at once.
async function raceOneRequest() {
  const customer = await createCustomer(adminId, 100);
  const { requestId, code } = await openRequest(worker.workerId, customer, 40);

  const results = await Promise.all(
    Array.from({ length: REQUESTS }, () =>
      confirm(worker.workerId, requestId, code),
    ),
  );

  expect(countOutcomes(results)).toEqual({
    confirmed: 1,
    closed: REQUESTS - 1,
  });
  expect(await readBalance(customer.customerId)).toBe(60);
  expect(await countSpends(customer.customerId)).toBe(1);
}

// Wrong codes at once: the tries are counted one by one, and five are all.
async function raceWrongCodes() {
  const customer = await createCustomer(adminId, 100);
  const { requestId, code } = await openRequest(worker.workerId, customer, 40);

  const results = await Promise.all(
    Array.from({ length: REQUESTS }, () =>
      confirm(worker.workerId, requestId, otherCode(code)),
    ),
  );

  expect(countOutcomes(results)).toEqual({ wrong_code: 4, locked: 4 });
  expect((await readRequest(requestId)).attempts).toBe(5);
  expect((await confirm(worker.workerId, requestId, code)).outcome).toBe(
    'locked',
  );
  expect(await readBalance(customer.customerId)).toBe(100);
}

// Two partners ask for the whole balance, and both codes are right.
async function raceTwoPartnersForOneBalance() {
  const customer = await createCustomer(adminId, 100);
  const first = await openRequest(worker.workerId, customer, 100);
  const second = await openRequest(otherWorker.workerId, customer, 100);

  const results = await Promise.all([
    confirm(worker.workerId, first.requestId, first.code),
    confirm(otherWorker.workerId, second.requestId, second.code),
  ]);

  expect(countOutcomes(results)).toEqual({ confirmed: 1, not_enough: 1 });
  expect(await readBalance(customer.customerId)).toBe(0);
  expect(await countSpends(customer.customerId)).toBe(1);
}

describe('spending bonus at a partner in parallel', () => {
  it('spends once when one request is confirmed many times', () =>
    repeat(ROUNDS, raceOneRequest));

  it('counts every wrong code and stops at five', () =>
    repeat(ROUNDS, raceWrongCodes));

  it('lets only one of two requests spend the same balance', () =>
    repeat(ROUNDS, raceTwoPartnersForOneBalance));
});
