import { randomUUID } from 'node:crypto';

import { assertOk, createAdminClient } from '../../scripts/admin-client.mjs';
import { createUserWithRole } from '../../scripts/user-service.mjs';

// Needs the local database. Requests and bonus rows can never be deleted, so
// `npm run db:reset` clears what these tests leave.
process.loadEnvFile('.env');

export const database = createAdminClient();

export type Outcome = { outcome: string; tries_left: number };

export async function createPerson(role: string) {
  return createUserWithRole(database, {
    email: `parallel-${randomUUID()}@example.com`,
    password: `Aa1!${randomUUID()}`,
    role,
  }) as Promise<string>;
}

export async function createPartner(adminId: string) {
  const inserted = await database
    .from('partners')
    .insert({ name: 'Parallel partner', type: 'shop' })
    .select('id')
    .single();
  const partnerId = assertOk(inserted, 'create partner').id as string;
  const workerId = await createPerson('customer');
  const added = await database.rpc('add_partner_member', {
    target_partner: partnerId,
    member_email: await readEmail(workerId),
    actor: adminId,
  });
  assertOk(added, 'add worker');

  return { partnerId, workerId };
}

async function readEmail(userId: string) {
  const found = await database.auth.admin.getUserById(userId);

  return assertOk(found, 'read user').user.email as string;
}

export async function createCustomer(adminId: string, balance: number) {
  const customerId = await createPerson('customer');
  const adjusted = await database.rpc('adjust_bonus', {
    target_user: customerId,
    actor: adminId,
    amount: balance,
    reason: 'parallel test',
    request_key: randomUUID(),
  });
  assertOk(adjusted, 'give bonus');
  const token = await database.rpc('get_customer_qr', { actor: customerId });

  return { customerId, token: assertOk(token, 'read code') as string };
}

// A request with its code shown, as it is just before the partner types it.
export async function openRequest(
  workerId: string,
  customer: { customerId: string; token: string },
  amount: number,
) {
  const created = await database.rpc('create_redemption', {
    actor: workerId,
    lookup_token: customer.token,
    amount,
    request_key: randomUUID(),
  });
  const requestId = assertOk(created, 'create request') as string;
  const shown = await database.rpc('show_redemption_code', {
    target: requestId,
    actor: customer.customerId,
  });

  return { requestId, code: assertOk(shown, 'show code') as string };
}

export async function confirm(
  workerId: string,
  requestId: string,
  code: string,
): Promise<Outcome> {
  const result = await database.rpc('confirm_redemption', {
    target: requestId,
    actor: workerId,
    code,
  });

  return assertOk(result, 'confirm')[0];
}

export function otherCode(code: string) {
  return code === '000000' ? '000001' : '000000';
}

export async function readBalance(customerId: string) {
  const row = await database
    .from('bonus_balances')
    .select('balance')
    .eq('user_id', customerId)
    .single();

  return Number(assertOk(row, 'read balance').balance);
}

export async function readRequest(requestId: string) {
  const row = await database
    .from('redemption_requests')
    .select('status, attempts')
    .eq('id', requestId)
    .single();

  return assertOk(row, 'read request') as { status: string; attempts: number };
}

export async function countSpends(customerId: string) {
  const rows = await database
    .from('bonus_ledger')
    .select('id')
    .eq('user_id', customerId)
    .eq('type', 'spend');

  return assertOk(rows, 'read spends').length;
}

export function countOutcomes(results: Outcome[]) {
  const counts: Record<string, number> = {};
  results.forEach(({ outcome }) => {
    counts[outcome] = (counts[outcome] ?? 0) + 1;
  });

  return counts;
}
