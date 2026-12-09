import { expect, type Page, test } from '@playwright/test';

import az from '../../messages/az.json';
import { signInCustomer } from './support/account-steps';
import {
  createOrderFor,
  fill,
  giveBonus,
  hideTour,
  money,
  readQrToken,
} from './support/bonus-steps';
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from './support/test-users';

let admin: TestUser;
let customer: TestUser;
let stranger: TestUser;
const tourIds: string[] = [];

test.beforeAll(async () => {
  [admin, customer, stranger] = await Promise.all([
    createTestUser('admin'),
    createTestUser('customer'),
    createTestUser('customer'),
  ]);
  await giveBonus(admin, customer, 40, 'Welcome gift for the test');
});

// A customer with bonus history cannot be deleted: the history stays until
// the next database reset. Only the people without any are removed.
test.afterAll(async () => {
  await Promise.all([admin, stranger].map(deleteTestUser));
  await Promise.all(tourIds.map(hideTour));
});

async function openBonus(page: Page, user: TestUser) {
  await signInCustomer(page, user.email, user.password);
  await expect(page).toHaveURL(/\/account$/);
  await page.goto('/account?tab=bonus');
}

async function openOrders(page: Page) {
  await signInCustomer(page, customer.email, customer.password);
  await expect(page).toHaveURL(/\/account$/);
  await page.goto('/account?tab=orders');
}

test('the bonus tab shows balance, expiry, history and a code', async ({
  page,
}) => {
  await openBonus(page, customer);

  await expect(page.getByText(money(40)).first()).toBeVisible();
  await expect(page.getByText('Welcome gift for the test')).toBeVisible();
  await expect(page.getByText(money(40, true))).toBeVisible();
  await expect(page.getByText(az.bonus.history.types.adjust)).toBeVisible();
  await expect(page.getByRole('img', { name: az.bonus.qr.alt })).toBeVisible();
});

test('a new code replaces the old one', async ({ page }) => {
  await openBonus(page, customer);
  const code = page.getByRole('img', { name: az.bonus.qr.alt }).locator('path');
  const before = await code.getAttribute('d');
  const oldToken = await readQrToken(customer);

  await page.getByRole('button', { name: az.bonus.qr.renew }).click();
  await expect(page.getByText(az.bonus.qr.renewed)).toBeVisible();

  await expect(code).not.toHaveAttribute('d', before ?? '');
  expect(await readQrToken(customer)).not.toBe(oldToken);
});

test('the code holds only a random token, not the account id', async () => {
  const token = await readQrToken(customer);

  expect(token).toMatch(/^[0-9a-f]{48}$/);
  expect(token).not.toContain(customer.id.replaceAll('-', ''));
});

test('a customer and a signed-in admin see only their own bonus', async ({
  page,
}) => {
  await openBonus(page, stranger);
  await expect(page.getByText(money(0)).first()).toBeVisible();
  await expect(page.getByText('Welcome gift for the test')).toBeHidden();
  await expect(page.getByText(az.bonus.history.empty)).toBeVisible();

  await page.context().clearCookies();
  await openBonus(page, admin);
  await expect(page.getByText(money(0)).first()).toBeVisible();
  await expect(page.getByText('Welcome gift for the test')).toBeHidden();
});

test('bonus pays part of an order, and the rest stays to pay', async ({
  page,
}) => {
  const tour = await createOrderFor(customer);
  tourIds.push(tour.tourId);
  await openOrders(page);

  await expect(page.getByText(az.bonus.apply.title)).toBeVisible();
  await page.getByLabel(az.bonus.apply.label).fill('25');
  await page.getByRole('button', { name: az.bonus.apply.submit }).click();

  await expect(page.getByText(fill(az.bonus.apply.applied, 25))).toBeVisible();
  await expect(page.getByText(fill(az.bonus.apply.due, 425))).toBeVisible();
  await expect(page.getByLabel(az.bonus.apply.label)).toBeHidden();
});

test('a dollar order waits for its confirmation', async ({ page }) => {
  const tour = await createOrderFor(customer, 'USD');
  tourIds.push(tour.tourId);
  await openOrders(page);

  await expect(page.getByText(az.bonus.apply.afterConfirmation)).toBeVisible();
  await expect(page.getByLabel(az.bonus.apply.label)).toBeHidden();
});
