import { expect, test } from '@playwright/test';
import { createClient } from '@supabase/supabase-js';

import adminText from '../../messages/admin.az.json';
import { signIn } from './support/sign-in';
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from './support/test-users';

const text = adminText.customers;
let admin: TestUser;
let customer: TestUser;

test.beforeAll(async () => {
  admin = await createTestUser('admin');
  customer = await createTestUser('customer');
});

test.afterAll(async () => {
  await Promise.all([admin, customer].map(deleteTestUser));
});

// The same public API and key that any visitor's browser could use.
async function canSignIn(user: TestUser) {
  const api = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false } },
  );
  const { error } = await api.auth.signInWithPassword(user);

  return !error;
}

test('an admin deactivates a customer and activates them again', async ({
  page,
}) => {
  await signIn(page, admin);
  await expect(page).toHaveURL(/\/admin$/);
  await page.goto(`/admin/customers?q=${customer.email}`);
  expect(await canSignIn(customer)).toBe(true);

  await page
    .getByRole('button', { name: `${text.deactivate}: ${customer.email}` })
    .click();
  await expect(page.getByText(text.inactive, { exact: true })).toBeVisible();
  expect(await canSignIn(customer)).toBe(false);

  await page.goto(`/admin/customers?q=${customer.email}&active=1`);
  await expect(page.getByText(text.empty)).toBeVisible();
  await page.getByLabel(text.activeOnly).uncheck();
  await page.getByRole('button', { name: adminText.common.search }).click();
  await expect(page.getByText(customer.email).first()).toBeVisible();

  await page
    .getByRole('button', { name: `${text.activate}: ${customer.email}` })
    .click();
  await expect(page.getByText(text.inactive, { exact: true })).toBeHidden();
  expect(await canSignIn(customer)).toBe(true);
});
