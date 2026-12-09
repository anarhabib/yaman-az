import { expect, test } from '@playwright/test';

import az from '../../messages/az.json';
import partner from '../../messages/partner.az.json';
import { signInCustomer } from './support/account-steps';
import { giveBonus, money } from './support/bonus-steps';
import {
  addWorker,
  createPartner,
  deactivatePartner,
  nameCustomer,
  openRequest,
  signInPartner,
  spendAtPartner,
  type TestPartner,
} from './support/partner-steps';
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from './support/test-users';

let admin: TestUser;
let customer: TestUser;
let stranger: TestUser;
let hotelWorker: TestUser;
let cafeWorker: TestUser;
let hotel: TestPartner;
let cafe: TestPartner;

test.beforeAll(async () => {
  [admin, customer, stranger, hotelWorker, cafeWorker] = await Promise.all([
    createTestUser('admin'),
    createTestUser('customer'),
    createTestUser('customer'),
    createTestUser('customer'),
    createTestUser('customer'),
  ]);
  [hotel, cafe] = await Promise.all([
    createPartner(100),
    createPartner(50, 'restaurant'),
  ]);
  await addWorker(hotel, admin, hotelWorker);
  await addWorker(cafe, admin, cafeWorker);
  await nameCustomer(customer, 'Leyla Aliyeva');
  await giveBonus(admin, customer, 80, 'Gift for the access test');
  await spendAtPartner(hotelWorker, customer, 20);
  await openRequest(hotelWorker, customer, 15);
});

test.afterAll(async () => {
  await Promise.all([hotel, cafe].map(deactivatePartner));
  await Promise.all([admin, stranger].map(deleteTestUser));
});

test('a customer and an admin do not get into the partner panel', async ({
  page,
}) => {
  await signInCustomer(page, customer.email, customer.password);
  await expect(page).toHaveURL(/\/account$/);
  await page.goto('/partner');
  await expect(page).toHaveURL(/\/partner\/login$/);

  await page.context().clearCookies();
  await signInPartner(page, admin, false);
  await expect(page.getByText(partner.signIn.notPartner)).toBeVisible();
  await page.goto('/partner');
  await expect(page).toHaveURL(/\/partner\/login$/);
});

test('a partner does not see the requests and spends of another', async ({
  page,
}) => {
  await signInPartner(page, cafeWorker);
  await expect(page.getByText(partner.open.empty)).toBeVisible();

  await page.goto('/partner/report');
  await expect(page.getByText(partner.report.empty)).toBeVisible();
  const file = await page.request.get('/partner/report/csv');
  expect(await file.text()).not.toContain('Leyla');
});

test('a partner sees its own spend with the share that is paid back', async ({
  page,
}) => {
  await signInPartner(page, hotelWorker);
  await page.goto('/partner/report');

  await expect(page.getByText('Leyla A.').first()).toBeVisible();
  await expect(page.getByText(money(20)).first()).toBeVisible();
  await expect(page.getByText('100%')).toBeVisible();
});

test('the report file is only for a signed-in worker', async ({ request }) => {
  expect((await request.get('/partner/report/csv')).status()).toBe(403);
});

test('another customer does not see the request', async ({ page }) => {
  await signInCustomer(page, stranger.email, stranger.password);
  await expect(page).toHaveURL(/\/account$/);
  await page.goto('/account?tab=bonus');

  await expect(page.getByText(az.bonus.history.empty)).toBeVisible();
  await expect(page.getByText(az.bonus.redemption.title)).toBeHidden();
});
