import { expect, test } from '@playwright/test';

import {
  createVisitor,
  register,
  removeAccount,
  signInCustomer,
} from './support/account-steps';
import { readMailLink } from './support/mailbox';

const visitor = createVisitor();

// Each step needs the account that the previous one left behind.
test.describe.configure({ mode: 'serial' });
test.afterAll(() => removeAccount(visitor.email));

test('register, confirm, sign in and edit the profile', async ({ page }) => {
  await register(page, visitor);
  await signInCustomer(page, visitor.email, visitor.password);
  await expect(page.getByText('hələ təsdiqlənməyib')).toBeVisible();

  await page.goto(await readMailLink(visitor.email, 'email'));
  await page.getByRole('button', { name: 'E-poçtu təsdiqlə' }).click();
  await expect(page).toHaveURL(/\/kabinet$/);

  await page.getByRole('button', { name: 'Çıxış' }).click();
  await expect(page).toHaveURL(/\/giris$/);
  await signInCustomer(page, visitor.email, visitor.password);
  await expect(page.getByLabel('Ad və soyad')).toHaveValue(visitor.name);

  await page.getByLabel(/^Telefon/).fill('+994 50 123 45 67');
  await page.getByRole('button', { name: 'Yadda saxla' }).click();
  await expect(page.getByRole('status')).toContainText('yadda saxlandı');
  await page.reload();
  await expect(page.getByLabel(/^Telefon/)).toHaveValue('+994 50 123 45 67');
});

test('a forgotten password can be replaced', async ({ page }) => {
  const password = `${visitor.password}-new`;

  await page.goto('/parol-berpasi');
  await page.getByLabel('E-poçt').fill(visitor.email);
  await page.getByRole('button', { name: 'Link göndər' }).click();
  await expect(page.getByRole('status')).toContainText('link göndərildi');

  await page.goto(await readMailLink(visitor.email, 'recovery'));
  await page.getByRole('button', { name: 'Davam et' }).click();
  await page.getByLabel(/^Yeni parol/).fill(password);
  await page.getByRole('button', { name: 'Parolu yadda saxla' }).click();
  await expect(page.getByRole('status')).toContainText('Parol yeniləndi');

  await page.context().clearCookies();
  await signInCustomer(page, visitor.email, password);
  await expect(page).toHaveURL(/\/kabinet$/);
});
