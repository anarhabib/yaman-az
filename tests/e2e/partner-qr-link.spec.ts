import { expect, type Page, test } from '@playwright/test';

import partner from '../../messages/partner.az.json';
import {
  addWorker,
  createPartner,
  deactivatePartner,
  nameCustomer,
  readToken,
  signInPartner,
  type TestPartner,
} from './support/partner-steps';
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from './support/test-users';

// The customer's QR code holds a link, so the phone camera of the worker opens
// the panel and the customer is found without scanning again.
let admin: TestUser;
let customer: TestUser;
let worker: TestUser;
let hotel: TestPartner;

test.beforeAll(async () => {
  [admin, customer, worker] = await Promise.all([
    createTestUser('admin'),
    createTestUser('customer'),
    createTestUser('customer'),
  ]);
  hotel = await createPartner(100);
  await addWorker(hotel, admin, worker);
  await nameCustomer(customer, 'Aysel Mammadova');
});

test.afterAll(async () => {
  await deactivatePartner(hotel);
  await deleteTestUser(admin);
});

async function expectCustomerFound(page: Page) {
  const name = partner.request.customer.replace('{name}', 'Aysel M.');

  await expect(page.getByText(name)).toBeVisible();
}

test('a QR link opens the panel with the customer found', async ({ page }) => {
  await signInPartner(page, worker);

  await page.goto(`/partner?code=${await readToken(customer)}`);

  await expectCustomerFound(page);
  await expect(page).toHaveURL(/\/partner$/);
});

test('a worker who is signed out gets the customer after signing in', async ({
  page,
}) => {
  const token = await readToken(customer);

  await page.goto(`/partner?code=${token}`);
  await expect(page).toHaveURL(new RegExp(`/partner/login\\?code=${token}`));
  await page.getByLabel(partner.signIn.email).fill(worker.email);
  await page.getByLabel(partner.signIn.password).fill(worker.password);
  await page.getByRole('button', { name: partner.signIn.submit }).click();

  await expectCustomerFound(page);
});

test('a code in the link that no customer has is told', async ({ page }) => {
  await signInPartner(page, worker);

  await page.goto(`/partner?code=${'0'.repeat(48)}`);

  await expect(page.getByText(partner.scan.notFound)).toBeVisible();
});
