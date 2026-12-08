import { expect, test } from '@playwright/test';
import { createClient } from '@supabase/supabase-js';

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
  await page.goto('/ru/kabinet');
  await expect(page).toHaveURL(/\/ru\/giris$/);

  await page.goto('/yeni-parol');
  await expect(page).toHaveURL(/\/giris$/);
});

test('the session survives the public pages', async ({ page, context }) => {
  await signInCustomer(page, owner.email, owner.password);
  await expect(page).toHaveURL(/\/kabinet$/);

  const cookies = await context.cookies();
  const session = cookies.find((cookie) => cookie.name.startsWith('sb-'));
  // Kept after the browser closes.
  expect(session?.expires).toBeGreaterThan(Date.now() / 1000 + 86_400);

  await page.goto('/en/turlar');
  await page.goto('/giris');
  await expect(page).toHaveURL(/\/kabinet$/);
});

test('a used or made-up link is refused', async ({ page }) => {
  await page.goto('/tesdiq?token_hash=nothing&type=email');
  await page.getByRole('button', { name: 'E-poçtu təsdiqlə' }).click();

  await expect(page.getByText('Link yararsızdır')).toBeVisible();
});
