import { expect, test } from '@playwright/test';

test('home search leads to a filtered catalogue', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('İstiqamət').selectOption('turkey');
  await page.getByRole('button', { name: 'Turları göstər' }).click();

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
  await page.goto('/turlar/roma');
  await page.getByLabel('Adınız').fill('Test');
  const popup = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'WhatsApp-da göndər' }).click();
  const opened = await popup;
  await opened.waitForURL(/wa.me/);

  expect(decodeURIComponent(opened.url())).toContain('Roma');
});

test('gallery opens and closes', async ({ page }) => {
  await page.goto('/turlar/dubay');
  await page
    .getByRole('button', { name: /Şəkli böyüt/ })
    .first()
    .click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Bağla' }).click();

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
  await page.goto('/turlar');
  await page.getByRole('link', { name: 'Azərbaycan', exact: true }).click();

  await expect(page).toHaveURL(/region=azerbaijan/);
  await expect(page.getByRole('heading', { level: 3 })).toHaveCount(3);
});
