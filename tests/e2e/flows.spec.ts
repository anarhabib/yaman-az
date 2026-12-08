import { expect, test } from '@playwright/test';

import az from '../../messages/az.json';

test('home search leads to a filtered catalogue', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel(az.search.region).selectOption('turkey');
  await page.getByRole('button', { name: az.search.submit }).click();

  await expect(page).toHaveURL(/region=turkey/);
  await expect(page.getByRole('heading', { level: 3 })).toHaveCount(3);
});

test('inquiry form opens WhatsApp with the tour name', async ({
  page,
  context,
}) => {
  // Keep the test offline: never load the real WhatsApp site.
  await context.route('https://wa.me/**', (route) =>
    route.fulfill({ body: 'stub' }),
  );
  await page.goto('/tours/roma');
  await page.getByLabel(az.form.name).fill('Test');
  const popup = page.waitForEvent('popup');
  await page.getByRole('button', { name: az.form.submit }).click();
  const opened = await popup;
  await opened.waitForURL(/wa.me/);

  expect(decodeURIComponent(opened.url())).toContain('Roma');
});

test('gallery opens and closes', async ({ page }) => {
  await page.goto('/tours/dubay');
  await page
    .getByRole('button', { name: new RegExp(az.tour.openPhoto) })
    .first()
    .click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: az.tour.close }).click();

  await expect(page.getByRole('dialog')).toBeHidden();
});

test('language switch keeps the page', async ({ page, isMobile }) => {
  await page.goto('/info');
  if (isMobile) await page.getByRole('button', { name: 'Menyu' }).click();
  await page.locator('a[hreflang="ru"]:visible').click();

  await expect(page).toHaveURL(/\/ru\/info$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
});

test('region tabs filter the catalogue', async ({ page }) => {
  await page.goto('/tours');
  await page
    .getByRole('link', { name: az.regions.azerbaijan, exact: true })
    .click();

  await expect(page).toHaveURL(/region=azerbaijan/);
  await expect(page.getByRole('heading', { level: 3 })).toHaveCount(3);
});
