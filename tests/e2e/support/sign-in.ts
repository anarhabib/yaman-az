import type { Page } from '@playwright/test';

import type { TestUser } from './test-users';

export async function signIn(page: Page, user: TestUser) {
  await page.goto('/admin/giris');
  await page.getByLabel('E-poçt').fill(user.email);
  await page.getByLabel('Parol').fill(user.password);
  await page.getByRole('button', { name: 'Daxil ol' }).click();
}
