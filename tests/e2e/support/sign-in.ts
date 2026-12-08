import type { Page } from '@playwright/test';

import admin from '../../../messages/admin.az.json';
import type { TestUser } from './test-users';

export async function signIn(page: Page, user: TestUser) {
  await page.goto('/admin/login');
  await page.getByLabel(admin.signIn.email).fill(user.email);
  await page.getByLabel(admin.signIn.password).fill(user.password);
  await page.getByRole('button', { name: admin.signIn.submit }).click();
}
