import { expect, test } from '@playwright/test';

import az from '../../messages/az.json';
import {
  createVisitor,
  register,
  removeAccount,
} from './support/account-steps';
import { readMailLink } from './support/mailbox';
import {
  createBuyer,
  findOrders,
  removeOrders,
  submitOrder,
} from './support/order-steps';

const visitor = createVisitor();
const buyer = createBuyer();

test.afterAll(async () => {
  await removeOrders('contact_name', buyer.name);
  await removeOrders('email', visitor.email);
  await removeAccount(visitor.email);
});

test('the same order request sent twice books once', async ({ page }) => {
  await page.goto('/tours/roma');
  const sending = page.waitForRequest((request) =>
    Boolean(request.headers()['next-action']),
  );
  await submitOrder(page, buyer);

  const replay = await page.request.fetch(await sending);

  // The answer carries the action's result, so the replay really ran.
  expect(await replay.text()).toContain('isSignedIn');
  expect(await findOrders('contact_name', buyer.name)).toHaveLength(1);
});

test('the success notice leaves and the form starts over', async ({ page }) => {
  const once = createBuyer();
  await page.goto('/tours/roma');
  await submitOrder(page, once);
  await removeOrders('contact_name', once.name);

  await expect(page.getByLabel(az.form.name)).toHaveValue('');
  // A pointer resting on the notice would pause its timer.
  await page.mouse.move(0, 0);
  await expect(page.getByText(az.form.sentTitle)).toBeHidden({
    timeout: 10_000,
  });
});

test('a filled hidden field saves nothing', async ({ page }) => {
  const bot = createBuyer();
  await page.goto('/tours/roma');
  await page.locator('input[name="homepage"]').fill('https://spam.example');
  await submitOrder(page, bot);

  expect(await findOrders('contact_name', bot.name)).toHaveLength(0);
});

test('a guest order joins the account once confirmed', async ({ page }) => {
  const guest = { ...createBuyer(), email: visitor.email };
  await page.goto('/tours/roma');
  await submitOrder(page, guest);

  await register(page, visitor);
  await page.goto(await readMailLink(visitor.email, 'email'));
  await page.getByRole('button', { name: az.account.actions.email }).click();
  await page.getByRole('tab', { name: az.orders.title }).click();
  await expect(page.getByRole('heading', { level: 3 })).toHaveCount(1);

  // Signed in now: the form knows the customer, and the order is theirs.
  await page.goto('/tours/dubay');
  await expect(page.getByLabel(az.form.name)).toHaveValue(visitor.name);
  await expect(page.getByLabel(az.form.email)).toHaveValue(visitor.email);
  await submitOrder(page, { ...createBuyer(), email: visitor.email });
  await page.getByRole('button', { name: az.form.myOrders }).click();

  await expect(page.getByRole('heading', { level: 3 })).toHaveCount(2);
  await expect(
    page.getByText(az.orders.status.new, { exact: true }),
  ).toHaveCount(2);
});
