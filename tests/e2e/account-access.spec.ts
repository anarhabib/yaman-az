import { expect, test } from '@playwright/test';
import { createClient } from '@supabase/supabase-js';

import az from '../../messages/az.json';
import { signInCustomer } from './support/account-steps';
import {
  createTestUser,
  database,
  deleteTestUser,
  type TestUser,
} from './support/test-users';

let owner: TestUser;
let stranger: TestUser;

test.beforeAll(async () => {
  owner = await createTestUser('customer');
  stranger = await createTestUser('customer');
});

test.afterAll(async () => {
  await deleteTestUser(owner);
  await deleteTestUser(stranger);
});

// The same public API and key that any visitor's browser could use.
test("another customer's profile is out of reach", async () => {
  const api = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false } },
  );
  await api.auth.signInWithPassword(stranger);

  const read = await api.from('profiles').select().eq('id', owner.id);
  expect(read.data).toEqual([]);

  await api.from('profiles').update({ full_name: 'x' }).eq('id', owner.id);
  const kept = await database
    .from('profiles')
    .select('full_name')
    .eq('id', owner.id)
    .single();
  expect(kept.data?.full_name).toBe('');
});

test('the cabinet asks a visitor to sign in', async ({ page }) => {
  await page.goto('/ru/account');
  await expect(page).toHaveURL(/\/ru\/login$/);

  await page.goto('/new-password');
  await expect(page).toHaveURL(/\/login$/);
});

test('the session survives the public pages', async ({ page, context }) => {
  await signInCustomer(page, owner.email, owner.password);
  await expect(page).toHaveURL(/\/account$/);

  const cookies = await context.cookies();
  const session = cookies.find((cookie) => cookie.name.startsWith('sb-'));
  // Kept after the browser closes.
  expect(session?.expires).toBeGreaterThan(Date.now() / 1000 + 86_400);

  await page.goto('/en/tours');
  await page.goto('/login');
  await expect(page).toHaveURL(/\/account$/);
});

test('a used or made-up link is refused', async ({ page }) => {
  await page.goto('/confirm?token_hash=nothing&type=email');
  await page.getByRole('button', { name: az.account.actions.email }).click();

  await expect(page.getByText(az.account.errors.link)).toBeVisible();
});
