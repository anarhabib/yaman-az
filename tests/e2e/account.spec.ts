import { expect, test } from '@playwright/test';

import az from '../../messages/az.json';
import {
  createVisitor,
  register,
  removeAccount,
  signInCustomer,
} from './support/account-steps';
import { readMailLink } from './support/mailbox';

const visitor = createVisitor();

// Each step needs the account that the previous one left behind.
test.describe.configure({ mode: 'serial' });
test.afterAll(() => removeAccount(visitor.email));

test('register, confirm, sign in and edit the profile', async ({ page }) => {
  await register(page, visitor);
  await signInCustomer(page, visitor.email, visitor.password);
  await expect(page.getByText(az.account.errors.unconfirmed)).toBeVisible();

  await page.goto(await readMailLink(visitor.email, 'email'));
  await page.getByRole('button', { name: az.account.actions.email }).click();
  await expect(page).toHaveURL(/\/account$/);

  await page.getByRole('button', { name: az.account.actions.signOut }).click();
  await expect(page).toHaveURL(/\/login$/);
  await signInCustomer(page, visitor.email, visitor.password);
  await expect(page.getByLabel(az.account.fields.fullName)).toHaveValue(
    visitor.name,
  );

  await page.getByLabel(az.account.fields.phone).fill('+994 50 123 45 67');
  await page.getByRole('button', { name: az.account.actions.save }).click();
  await expect(page.getByRole('status')).toContainText(
    az.account.notices.profileSaved,
  );
  await page.reload();
  await expect(page.getByLabel(az.account.fields.phone)).toHaveValue(
    '+994 50 123 45 67',
  );
});

test('a forgotten password can be replaced', async ({ page }) => {
  const password = `${visitor.password}-new`;

  await page.goto('/forgot-password');
  await page.getByLabel(az.account.fields.email).fill(visitor.email);
  await page
    .getByRole('button', { name: az.account.actions.sendReset })
    .click();
  await expect(page.getByRole('status')).toContainText(
    az.account.notices.resetSent,
  );

  await page.goto(await readMailLink(visitor.email, 'recovery'));
  await page.getByRole('button', { name: az.account.actions.recovery }).click();
  await page.getByLabel(az.account.fields.newPassword).fill(password);
  await page
    .getByRole('button', { name: az.account.actions.savePassword })
    .click();
  await expect(page.getByRole('status')).toContainText(
    az.account.notices.passwordChanged,
  );

  await page.context().clearCookies();
  await signInCustomer(page, visitor.email, password);
  await expect(page).toHaveURL(/\/account$/);
});
