import { randomUUID } from 'node:crypto';

import { expect, test } from '@playwright/test';

import { signIn } from './support/sign-in';
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from './support/test-users';
import {
  createTour,
  deleteTour,
  expectInCatalogue,
  removeTourData,
  renameTour,
} from './support/tour-steps';

const suffix = randomUUID().slice(0, 8);
const title = `Sinaq turu ${suffix}`;
const slug = `sinaq-turu-${suffix}`;
let admin: TestUser;
let customer: TestUser;

test.beforeAll(async () => {
  admin = await createTestUser('admin');
  customer = await createTestUser('customer');
});

test.afterAll(async () => {
  await removeTourData(slug);
  await deleteTestUser(admin);
  await deleteTestUser(customer);
});

test('admin creates, edits and deletes a tour', async ({ page }) => {
  const renamed = `${title} yeni`;
  await signIn(page, admin);
  await expect(page).toHaveURL(/\/admin(\/turlar)?$/);

  await createTour(page, title);
  await expectInCatalogue(page, title);
  await renameTour(page, title, renamed);
  await expectInCatalogue(page, renamed);
  // Saved twice with the Russian panel closed, so its text must survive.
  await page.goto(`/ru/turlar/${slug}`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    `${title} ru`,
  );

  await deleteTour(page, renamed);
  const response = await page.goto(`/turlar/${slug}`);
  expect(response?.status()).toBe(404);
});

test('customer account cannot enter the panel', async ({ page }) => {
  await signIn(page, customer);
  await expect(
    page.getByRole('alert').filter({ hasText: 'icazəsi' }),
  ).toBeVisible();

  await page.goto('/admin/turlar');
  await expect(page).toHaveURL(/\/admin\/giris$/);
});

test('visitor is sent to the sign-in page', async ({ page }) => {
  await page.goto('/admin');

  await expect(page).toHaveURL(/\/admin\/giris$/);
});
