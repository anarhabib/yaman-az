import { randomUUID } from 'node:crypto';

import { expect, type Page, test } from '@playwright/test';

import adminText from '../../messages/admin.az.json';
import {
  createBookableTour,
  findOrders,
  removeOrders,
  sendOrder,
} from './support/order-steps';
import { signIn } from './support/sign-in';
import {
  createTestUser,
  database,
  deleteTestUser,
  type TestUser,
} from './support/test-users';
import { removeTourData } from './support/tour-steps';

const text = adminText.orders;
const status = adminText.orderStatus;
const slug = `managed-${randomUUID().slice(0, 8)}`;
let admin: TestUser;
let manager: TestUser;
let customer: TestUser;

test.beforeAll(async () => {
  admin = await createTestUser('admin');
  manager = await createTestUser('manager');
  customer = await createTestUser('customer');
  const tour = await createBookableTour(slug, 'EUR');
  await sendOrder(tour.departureId, randomUUID(), slug);
});

test.afterAll(async () => {
  await removeOrders('contact_name', slug);
  await removeTourData(slug);
  await Promise.all([admin, manager, customer].map(deleteTestUser));
});

async function openAs(page: Page, user: TestUser, path: string) {
  await signIn(page, user);
  await expect(page).toHaveURL(/\/admin$/);
  await page.goto(path);
}

async function expectNoSideScroll(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
}

async function readRole(userId: string) {
  const saved = await database
    .from('user_roles')
    .select('role')
    .eq('user_id', userId)
    .single();

  return saved.data?.role;
}

async function expectStatus(page: Page, label: string) {
  await expect(page.getByText(label, { exact: true })).toBeVisible();
}

test('a manager takes an order through its statuses', async ({ page }) => {
  await openAs(page, manager, '/admin/orders?status=new');
  await page.getByRole('link', { name: slug }).click();

  const rate = text.rateLabel.replace('{currency}', 'EUR');
  await page.getByLabel(rate).fill('2');
  await page.getByRole('button', { name: text.confirm }).click();
  await expectStatus(page, status.confirmed);
  await expectNoSideScroll(page);
  const [order] = await findOrders('contact_name', slug);
  expect(order.subtotal_azn).toBe(900);

  await page.getByRole('button', { name: text.complete }).click();
  await expectStatus(page, status.completed);

  await page.getByRole('button', { name: text.cancel }).click();
  await page
    .getByRole('alertdialog')
    .getByRole('button', { name: text.cancel })
    .click();
  await expectStatus(page, status.cancelled);
  await expect(page.getByRole('button', { name: text.cancel })).toBeHidden();
  await expect(
    page.getByText(`${status.completed} → ${status.cancelled}`),
  ).toBeVisible();
});

test('only an admin can change a role', async ({ page, browser }) => {
  const path = `/admin/customers?q=${customer.email}`;
  const label = `${adminText.customers.role}: ${customer.email}`;
  const other = await (await browser.newContext()).newPage();
  await openAs(other, manager, path);
  await expect(other.getByText(customer.email)).toBeVisible();
  await expect(other.getByRole('combobox')).toHaveCount(0);
  await other.context().close();

  await openAs(page, admin, path);
  await expectNoSideScroll(page);
  await page.getByLabel(label).selectOption('partner');
  const save = page.getByRole('button', { name: adminText.common.save });
  await save.click();
  await expect.poll(() => readRole(customer.id)).toBe('partner');
  await expect(save).toBeDisabled();
  await expect(page.getByLabel(label)).toHaveValue('partner');
});
