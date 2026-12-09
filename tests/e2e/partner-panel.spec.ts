import { type Browser, expect, type Page, test } from '@playwright/test';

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
  otherCode,
  readAttempts,
  readBalance,
  readToken,
  signInPartner,
  type TestPartner,
} from './support/partner-steps';
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from './support/test-users';

// The tests build on each other: the first one spends, the others count.
test.describe.configure({ mode: 'serial' });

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
  await giveBonus(admin, customer, 100, 'Gift for the partner test');
});

// The customer, the worker and the requests stay until the next database
// reset: bonus history and requests are never deleted.
test.afterAll(async () => {
  await deactivatePartner(hotel);
  await deleteTestUser(admin);
});

const text = partner.open;

function requestLine(amount: number) {
  return text.request
    .replace('{customer}', 'Aysel M.')
    .replace('{amount}', money(amount));
}

async function findCustomer(page: Page) {
  await page.getByLabel(partner.scan.manual).fill(await readToken(customer));
  await page.getByRole('button', { name: partner.scan.find }).click();
}

async function sendRequest(page: Page, amount: string) {
  await page.getByLabel(partner.request.amount).fill(amount);
  await page.getByRole('button', { name: partner.request.submit }).click();
}

// Phones are 390 px wide: nothing may push the page sideways.
async function expectNoSideScroll(page: Page) {
  const isWide = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(isWide).toBe(false);
}

// The worker finds the customer and sends a request for 30 AZN.
async function askForBonus(page: Page) {
  await signInPartner(page, worker);
  await findCustomer(page);
  const name = partner.request.customer.replace('{name}', 'Aysel M.');
  await expect(page.getByText(name)).toBeVisible();
  const available = partner.request.available.replace('{amount}', money(100));
  await expect(page.getByText(available)).toBeVisible();

  await sendRequest(page, '30.00');
  await expect(page.getByText(partner.request.created)).toBeVisible();
  await expect(page.getByText(requestLine(30))).toBeVisible();
  await expectNoSideScroll(page);
}

// The customer opens the cabinet in another browser and asks for the code.
async function showCode(browser: Browser) {
  const page = await (await browser.newContext()).newPage();
  await signInCustomer(page, customer.email, customer.password);
  await expect(page).toHaveURL(/\/account$/);
  await page.goto('/account?tab=bonus');
  await expect(page.getByText(az.bonus.redemption.title)).toBeVisible();
  await page.getByRole('button', { name: az.bonus.redemption.show }).click();
  const code = (await page.getByText(/^\d{6}$/).textContent()) ?? '';

  return { page, code };
}

async function typeCode(page: Page, code: string) {
  await page.getByLabel(text.code).fill(code);
  await page.getByRole('button', { name: text.confirm }).click();
}

test('the customer shows the code, the partner types it and the bonus is spent', async ({
  page,
  browser,
}) => {
  await askForBonus(page);
  expect(await readBalance(customer)).toBe(100);
  const shown = await showCode(browser);

  await typeCode(page, otherCode(shown.code));
  await expect(page.getByText('Qalan cəhd: 4')).toBeVisible();
  await typeCode(page, shown.code);
  const spent = partner.outcome.confirmed.replace('{amount}', money(30));
  await expect(page.getByText(spent)).toBeVisible();
  expect(await readBalance(customer)).toBe(70);

  const types = az.bonus.history.types;
  await expect(shown.page.getByText(types.spendAtPartner)).toBeVisible();
  await expect(shown.page.getByText(az.bonus.redemption.title)).toBeHidden();
  await shown.page.context().close();
});

test('the report shows the spend, and the file has it too', async ({
  page,
}) => {
  await signInPartner(page, worker);
  await page.goto('/partner/report');

  await expect(page.getByText('Aysel M.').first()).toBeVisible();
  await expect(page.getByText(money(30)).first()).toBeVisible();
  await expectNoSideScroll(page);

  const file = await page.request.get('/partner/report/csv');
  const body = await file.text();
  expect(file.headers()['content-type']).toContain('text/csv');
  expect(body.startsWith('\uFEFF')).toBe(true);
  expect(body).toContain('"Aysel M.";30,00;100,00;30,00');
});

test('five wrong codes stop the request', async ({ page }) => {
  const { requestId, code } = await openRequest(worker, customer, 10);
  await signInPartner(page, worker);
  await expect(page.getByText(requestLine(10))).toBeVisible();

  for (let attempt = 0; attempt < 5; attempt += 1) {
    await page.getByLabel(text.code).fill(otherCode(code));
    await page.getByRole('button', { name: text.confirm }).click();
    const left = 4 - attempt;
    const message = left > 0 ? `Qalan cəhd: ${left}.` : partner.outcome.locked;
    await expect(page.getByText(message)).toBeVisible();
  }

  expect(await readAttempts(requestId)).toEqual({
    attempts: 5,
    status: 'locked',
  });
  expect(await readBalance(customer)).toBe(70);
});

test('a partner cancels its own request', async ({ page }) => {
  const { requestId } = await openRequest(worker, customer, 5);
  await signInPartner(page, worker);
  await expect(page.getByText(requestLine(5))).toBeVisible();

  await page.getByRole('button', { name: text.cancel }).click();

  await expect(page.getByText(text.cancelled)).toBeVisible();
  expect((await readAttempts(requestId)).status).toBe('cancelled');
});
