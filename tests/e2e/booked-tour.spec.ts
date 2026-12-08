import { randomUUID } from 'node:crypto';

import { expect, test } from '@playwright/test';

import adminText from '../../messages/admin.az.json';
import { confirmDelete } from './support/confirm-delete';
import {
  createBookableTour,
  findOrders,
  removeOrders,
  sendOrder,
} from './support/order-steps';
import { signIn } from './support/sign-in';
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from './support/test-users';
import { removeTourData } from './support/tour-steps';

const slug = `booked-${randomUUID().slice(0, 8)}`;
let admin: TestUser;
let tour: Awaited<ReturnType<typeof createBookableTour>>;

test.beforeAll(async () => {
  admin = await createTestUser('admin');
  tour = await createBookableTour(slug);
});

test.afterAll(async () => {
  await removeOrders('contact_name', slug);
  await removeTourData(slug);
  await deleteTestUser(admin);
});

test('parallel requests with one key make one order', async () => {
  const key = randomUUID();
  const answers = await Promise.all(
    Array.from({ length: 5 }, () => sendOrder(tour.departureId, key, slug)),
  );

  expect(answers.map((answer) => answer.error)).toEqual(Array(5).fill(null));
  expect(new Set(answers.map((answer) => answer.data)).size).toBe(1);
  expect(await findOrders('contact_name', slug)).toHaveLength(1);
});

test('a booked departure and its tour cannot be removed', async ({ page }) => {
  await sendOrder(tour.departureId, randomUUID(), slug);
  const refusal = page.getByText(adminText.errors.departureHasOrders);
  const buttons = page.getByRole('button', { name: adminText.common.delete });
  await signIn(page, admin);
  await expect(page).toHaveURL(/\/admin(\/tours)?$/);
  await page.goto(`/admin/tours/${tour.tourId}`);

  // The tour's own delete button comes last.
  await buttons.last().click();
  await confirmDelete(page);
  await expect(refusal).toBeVisible();

  // The first one removes the departure row; saving is then refused.
  await page.reload();
  await buttons.first().click();
  await page.getByRole('button', { name: adminText.common.save }).click();
  await expect(refusal).toBeVisible();
});
