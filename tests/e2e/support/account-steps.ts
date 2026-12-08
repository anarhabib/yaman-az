import { randomUUID } from 'node:crypto';

import { expect, type Page } from '@playwright/test';

import { assertOk } from '../../../scripts/admin-client.mjs';
import { database } from './test-users';

export function createVisitor() {
  return {
    name: 'Test Müştəri',
    email: `e2e-${randomUUID()}@example.com`,
    password: `Aa1!${randomUUID()}`,
  };
}

export async function register(
  page: Page,
  visitor: ReturnType<typeof createVisitor>,
) {
  await page.goto('/qeydiyyat');
  await page.getByLabel('Ad və soyad').fill(visitor.name);
  await page.getByLabel('E-poçt').fill(visitor.email);
  await page.getByLabel(/^Yeni parol/).fill(visitor.password);
  await page.getByRole('button', { name: 'Hesab yarat' }).click();
  await expect(page.getByRole('status')).toContainText('Təsdiq linkini');
}

export async function signInCustomer(
  page: Page,
  email: string,
  password: string,
) {
  await page.goto('/giris');
  await page.getByLabel('E-poçt').fill(email);
  await page.getByLabel('Parol', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Daxil ol' }).click();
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
