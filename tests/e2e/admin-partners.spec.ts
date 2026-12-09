import { randomUUID } from 'node:crypto';

import { expect, type Page, test } from '@playwright/test';

import adminText from '../../messages/admin.az.json';
import partner from '../../messages/partner.az.json';
import { giveBonus, money } from './support/bonus-steps';
import {
  addWorker,
  createPartner,
  deactivatePartner,
  nameCustomer,
  spendAtPartner,
  type TestPartner,
} from './support/partner-steps';
import { signIn } from './support/sign-in';
import {
  createTestUser,
  database,
  deleteTestUser,
  type TestUser,
} from './support/test-users';

const text = adminText.partners;
let admin: TestUser;
let manager: TestUser;
let customer: TestUser;
let worker: TestUser;
let spender: TestUser;
let reported: TestPartner;
const createdNames: string[] = [];

test.beforeAll(async () => {
  [admin, manager, customer, worker, spender] = await Promise.all([
    createTestUser('admin'),
    createTestUser('manager'),
    createTestUser('customer'),
    createTestUser('customer'),
    createTestUser('customer'),
  ]);
  reported = await createPartner(50, 'restaurant');
  await addWorker(reported, admin, worker);
  await nameCustomer(spender, 'Samir Hasanov');
  await giveBonus(admin, spender, 60, 'Gift for the admin partner test');
  await spendAtPartner(worker, spender, 40);
});

// Partners with spends stay until the next database reset; they are switched
// off so that nothing else uses them.
test.afterAll(async () => {
  const partners = await database
    .from('partners')
    .select('id, name')
    .in('name', [...createdNames, reported.name]);
  await Promise.all(
    (partners.data ?? []).map((found) => deactivatePartner(found)),
  );
  await Promise.all([admin, manager].map(deleteTestUser));
});

async function signInAdmin(page: Page) {
  await signIn(page, admin);
  await expect(page).toHaveURL(/\/admin$/);
}

// The save takes a moment, so the database is asked until it answers.
async function expectPercent(name: string, percent: number) {
  await expect
    .poll(async () => {
      const saved = await database
        .from('partners')
        .select('reimbursement_percent')
        .eq('name', name)
        .single();

      return saved.data?.reimbursement_percent;
    })
    .toBe(percent);
}

// The account becomes a partner worker, and a customer again when removed.
async function addAndRemoveWorker(page: Page) {
  await page.getByLabel(text.workers.email).fill(customer.email);
  await page.getByRole('button', { name: text.workers.add }).click();
  await expect(page.getByText(customer.email)).toBeVisible();
  const role = await database
    .from('user_roles')
    .select('role')
    .eq('user_id', customer.id)
    .single();
  expect(role.data?.role).toBe('partner');

  await page
    .getByRole('button', { name: `${text.workers.remove}: ${customer.email}` })
    .click();
  await expect(page.getByText(text.workers.empty)).toBeVisible();
}

test('an admin adds a partner, changes its percentage and adds a worker', async ({
  page,
}) => {
  const name = `E2E new partner ${randomUUID().slice(0, 8)}`;
  createdNames.push(name);
  await signInAdmin(page);
  await page.goto('/admin/partners');

  await page.getByLabel(text.name).fill(name);
  await page.getByLabel(text.percent, { exact: false }).fill('80');
  await page.getByRole('button', { name: text.create }).click();
  await expect(page.getByRole('heading', { name })).toBeVisible();

  await page.getByLabel(text.percent, { exact: false }).fill('65');
  await page.getByRole('button', { name: adminText.common.save }).click();
  await expectPercent(name, 65);

  await addAndRemoveWorker(page);
});

test('a worker cannot be a manager, an unknown account or a second partner', async ({
  page,
}) => {
  await signInAdmin(page);
  await page.goto(`/admin/partners/${reported.id}`);
  const email = page.getByLabel(text.workers.email);

  await email.fill(manager.email);
  await page.getByRole('button', { name: text.workers.add }).click();
  await expect(page.getByText(text.workers.notAllowed)).toBeVisible();

  await email.fill('nobody@example.com');
  await page.getByRole('button', { name: text.workers.add }).click();
  await expect(page.getByText(text.workers.notFound)).toBeVisible();

  await email.fill(worker.email);
  await page.getByRole('button', { name: text.workers.add }).click();
  await expect(page.getByText(text.workers.notAllowed)).toBeVisible();
});

test('an admin reads the report of a partner and downloads it', async ({
  page,
}) => {
  await signInAdmin(page);
  await page.goto(`/admin/partners/${reported.id}`);

  await expect(page.getByText('Samir H.')).toBeVisible();
  await expect(page.getByText(money(40)).first()).toBeVisible();
  await expect(page.getByText(money(20)).first()).toBeVisible();
  await expect(page.getByText('50%')).toBeVisible();
  await expect(
    page.getByRole('link', { name: partner.report.csv }),
  ).toBeVisible();

  const file = await page.request.get(`/admin/partners/${reported.id}/csv`);
  expect(await file.text()).toContain('"Samir H.";40,00;50,00;20,00');
});

test('a manager does not manage partners', async ({ page }) => {
  await signIn(page, manager);
  await expect(page).toHaveURL(/\/admin$/);

  await page.goto('/admin/partners');
  await expect(page.getByText(text.adminOnly)).toBeVisible();
  const file = await page.request.get(`/admin/partners/${reported.id}/csv`);
  expect(file.status()).toBe(403);
});
