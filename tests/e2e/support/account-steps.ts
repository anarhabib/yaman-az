import { randomUUID } from 'node:crypto';

import { expect, type Page } from '@playwright/test';

import az from '../../../messages/az.json';
import { assertOk } from '../../../scripts/admin-client.mjs';
import { database } from './test-users';

export function createVisitor() {
  return {
    name: 'Test Customer',
    email: `e2e-${randomUUID()}@example.com`,
    password: `Aa1!${randomUUID()}`,
  };
}

export async function register(
  page: Page,
  visitor: ReturnType<typeof createVisitor>,
) {
  await page.goto('/register');
  await page.getByLabel(az.account.fields.fullName).fill(visitor.name);
  await page.getByLabel(az.account.fields.email).fill(visitor.email);
  await page.getByLabel(az.account.fields.newPassword).fill(visitor.password);
  await page.getByRole('button', { name: az.account.actions.signUp }).click();
  await expect(page.getByRole('status')).toContainText(
    az.account.notices.confirmationSent,
  );
}

export async function signInCustomer(
  page: Page,
  email: string,
  password: string,
) {
  await page.goto('/login');
  await page.getByLabel(az.account.fields.email).fill(email);
  await page
    .getByLabel(az.account.fields.password, { exact: true })
    .fill(password);
  await page.getByRole('button', { name: az.account.actions.signIn }).click();
}

export async function removeAccount(email: string) {
  const listed = await database.auth.admin.listUsers({ perPage: 1000 });
  const { users } = assertOk(listed, 'list users');
  const user = users.find(
    (candidate: { email?: string }) => candidate.email === email,
  );

  if (user) {
    assertOk(await database.auth.admin.deleteUser(user.id), 'delete user');
  }
}
