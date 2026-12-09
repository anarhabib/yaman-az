import { expect, type Page, test } from '@playwright/test';

import adminText from '../../messages/admin.az.json';
import {
  createOrderFor,
  giveBonus,
  hideTour,
  money,
} from './support/bonus-steps';
import { findOrders } from './support/order-steps';
import { signIn } from './support/sign-in';
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from './support/test-users';

const rules = adminText.bonus.rules;
const orders = adminText.orders;
const adjust = adminText.bonus.adjust;
let admin: TestUser;
let manager: TestUser;
let customer: TestUser;

test.beforeAll(async () => {
  [admin, manager, customer] = await Promise.all([
    createTestUser('admin'),
    createTestUser('manager'),
    createTestUser('customer'),
  ]);
});

// A customer with bonus history stays until the next database reset.
test.afterAll(async () => {
  await Promise.all([admin, manager].map(deleteTestUser));
});

async function signInStaff(page: Page, user: TestUser) {
  await signIn(page, user);
  await expect(page).toHaveURL(/\/admin$/);
}

// Lets the server, not the browser, judge what was typed.
async function skipBrowserChecks(page: Page) {
  await page.locator('form:visible').evaluateAll((forms) => {
    forms.forEach((form) => form.setAttribute('novalidate', ''));
  });
}

test('an admin adds a rule, and a wrong one is refused', async ({ page }) => {
  await signInStaff(page, admin);
  await page.goto('/admin/bonus');
  const rows = page.getByRole('row');
  const before = await rows.count();

  // The same numbers as the rule now, so other tests keep their results.
  await page.getByRole('button', { name: rules.add }).click();
  // The other browser project may add its own rule at the same moment.
  await expect.poll(() => rows.count()).toBeGreaterThan(before);

  await page.getByLabel(rules.earn).fill('150');
  await skipBrowserChecks(page);
  await page.getByRole('button', { name: rules.add }).click();
  await expect(page.getByText(rules.invalid)).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('cell', { name: '150', exact: true }),
  ).toBeHidden();
});

test('an admin corrects a balance, with a reason each time', async ({
  page,
}) => {
  await signInStaff(page, admin);
  await page.goto(`/admin/customers/${customer.id}`);
  await expect(page.getByTestId('balance')).toHaveText(money(0));

  await page.getByLabel(adjust.amount).fill('20');
  await page.getByLabel(adjust.reason).fill('First gift');
  await page.getByRole('button', { name: adjust.submit }).click();
  await expect(page.getByTestId('balance')).toHaveText(money(20));
  await expect(page.getByText(adjust.done)).toBeVisible();

  // The form has a new request key, so this is a second correction.
  await page.getByLabel(adjust.amount).fill('-5');
  await page.getByLabel(adjust.reason).fill('Second fix');
  await page.getByRole('button', { name: adjust.submit }).click();
  await expect(page.getByTestId('balance')).toHaveText(money(15));
  await expect(page.getByText('First gift')).toBeVisible();
  await expect(page.getByText('Second fix')).toBeVisible();
});

test('a correction without a reason is refused', async ({ page }) => {
  await signInStaff(page, admin);
  await page.goto(`/admin/customers/${customer.id}`);
  const balance = await page.getByTestId('balance').textContent();

  await page.getByLabel(adjust.amount).fill('7');
  await skipBrowserChecks(page);
  await page.getByRole('button', { name: adjust.submit }).click();

  await expect(page.getByText(adjust.reasonRequired)).toBeVisible();
  await expect(page.getByTestId('balance')).toHaveText(balance ?? '');
});

test('a manager sees the balance but cannot change rules or balances', async ({
  page,
}) => {
  await giveBonus(admin, customer, 1, 'For the manager to see');
  await signInStaff(page, manager);
  await page.goto('/admin/bonus');
  await expect(page.getByText(adminText.audit.adminOnly)).toBeVisible();

  await page.goto(`/admin/customers/${customer.id}`);
  await expect(page.getByTestId('balance')).toBeVisible();
  await expect(page.getByText(adjust.title)).toBeHidden();
});

test('a manager spends bonus on a customer order', async ({ page }) => {
  const buyer = await createTestUser('customer');
  await giveBonus(admin, buyer, 30, 'Bonus for the order');
  const tour = await createOrderFor(buyer);
  const [order] = await findOrders('departure_id', tour.departureId);

  await signInStaff(page, manager);
  await page.goto(`/admin/orders/${order.id}`);
  await page.getByLabel(orders.bonus.amount).fill('12.5');
  await page.getByRole('button', { name: orders.bonus.submit }).click();

  await expect(page.getByText(orders.bonusApplied)).toBeVisible();
  await expect(page.getByText('12,5 AZN', { exact: true })).toBeVisible();
  await expect(page.getByText('437,5 AZN', { exact: true })).toBeVisible();
  await expect(page.getByLabel(orders.bonus.amount)).toBeHidden();
  await hideTour(tour.tourId);
});
