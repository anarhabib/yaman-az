import { expect, test } from '@playwright/test';

import adminAz from '../../messages/admin.az.json';
import adminEn from '../../messages/admin.en.json';
import adminRu from '../../messages/admin.ru.json';
import partnerAz from '../../messages/partner.az.json';
import partnerRu from '../../messages/partner.ru.json';

test('the admin panel starts in Azerbaijani and remembers the chosen language', async ({
  page,
}) => {
  await page.goto('/admin/login');
  await expect(page.locator('h1')).toHaveText(adminAz.signIn.title);
  await expect(page.locator('html')).toHaveAttribute('lang', 'az');

  await page.getByRole('button', { name: 'Русский' }).click();
  await expect(page.locator('h1')).toHaveText(adminRu.signIn.title);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');

  await page.reload();
  await expect(page.locator('h1')).toHaveText(adminRu.signIn.title);

  await page.getByRole('button', { name: 'English' }).click();
  await expect(page.locator('h1')).toHaveText(adminEn.signIn.title);
});

test('the partner panel has the same switcher', async ({ page }) => {
  await page.goto('/partner/login');
  await expect(page.locator('h1')).toHaveText(partnerAz.signIn.title);

  await page.getByRole('button', { name: 'Русский' }).click();
  await expect(page.locator('h1')).toHaveText(partnerRu.signIn.title);
  await expect(page).toHaveTitle(partnerRu.meta.title);
});

test('the public site stays Azerbaijani without a prefix', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('lang', 'az');
});
