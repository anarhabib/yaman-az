import { randomUUID } from 'node:crypto';

import { expect, type Page } from '@playwright/test';

import partner from '../../../messages/partner.az.json';
import { assertOk } from '../../../scripts/admin-client.mjs';
import { database, type TestUser } from './test-users';

export type TestPartner = { id: string; name: string };

// A partner and its data stay until the next database reset, because the
// requests of a partner can never be deleted. The partner is switched off.
export async function createPartner(
  percent = 100,
  type = 'hotel',
): Promise<TestPartner> {
  const name = `E2E partner ${randomUUID().slice(0, 8)}`;
  const inserted = await database
    .from('partners')
    .insert({ name, type, reimbursement_percent: percent })
    .select('id')
    .single();

  return { id: assertOk(inserted, 'create partner').id as string, name };
}

export async function deactivatePartner(target: TestPartner) {
  assertOk(
    await database
      .from('partners')
      .update({ is_active: false })
      .eq('id', target.id),
    'deactivate partner',
  );
}

export async function addWorker(
  target: TestPartner,
  admin: TestUser,
  worker: TestUser,
) {
  assertOk(
    await database.rpc('add_partner_member', {
      target_partner: target.id,
      member_email: worker.email,
      actor: admin.id,
    }),
    'add worker',
  );
}

export async function nameCustomer(customer: TestUser, fullName: string) {
  assertOk(
    await database
      .from('profiles')
      .update({ full_name: fullName })
      .eq('id', customer.id),
    'name customer',
  );
}

// The token of the customer's QR code, made at the first call.
export async function readToken(customer: TestUser) {
  const made = await database.rpc('get_customer_qr', { actor: customer.id });

  return assertOk(made, 'read code') as string;
}

// A request as the panel makes it, and the code as the customer sees it.
export async function openRequest(
  worker: TestUser,
  customer: TestUser,
  amount: number,
) {
  const created = await database.rpc('create_redemption', {
    actor: worker.id,
    lookup_token: await readToken(customer),
    amount,
    request_key: randomUUID(),
  });
  const requestId = assertOk(created, 'create request') as string;
  const shown = await database.rpc('show_redemption_code', {
    target: requestId,
    actor: customer.id,
  });

  return { requestId, code: assertOk(shown, 'show code') as string };
}

export async function spendAtPartner(
  worker: TestUser,
  customer: TestUser,
  amount: number,
) {
  const { requestId, code } = await openRequest(worker, customer, amount);
  const confirmed = await database.rpc('confirm_redemption', {
    target: requestId,
    actor: worker.id,
    code,
  });

  return assertOk(confirmed, 'confirm')[0].outcome as string;
}

export async function readAttempts(requestId: string) {
  const found = await database
    .from('redemption_requests')
    .select('attempts, status')
    .eq('id', requestId)
    .single();

  return assertOk(found, 'read request') as {
    attempts: number;
    status: string;
  };
}

export async function readBalance(customer: TestUser) {
  const found = await database
    .from('bonus_balances')
    .select('balance')
    .eq('user_id', customer.id)
    .single();

  return Number(assertOk(found, 'read balance').balance);
}

// Waits for the panel, unless the account is not meant to get into it.
export async function signInPartner(
  page: Page,
  user: TestUser,
  isPartner = true,
) {
  await page.goto('/partner/login');
  await page.getByLabel(partner.signIn.email).fill(user.email);
  await page.getByLabel(partner.signIn.password).fill(user.password);
  await page.getByRole('button', { name: partner.signIn.submit }).click();
  if (isPartner) await expect(page).toHaveURL(/\/partner$/);
}

// Any code but the right one.
export function otherCode(code: string) {
  return code === '000000' ? '000001' : '000000';
}
