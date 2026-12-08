import { expect, test } from '@playwright/test';

const paths = [
  '/',
  '/turlar',
  '/turlar/istanbul-4-gece',
  '/xeberler',
  '/info',
  '/elaqe',
  '/giris',
  '/qeydiyyat',
  '/parol-berpasi',
  '/tesdiq?token_hash=x&type=email',
  '/ru/qeydiyyat',
  '/ru/turlar',
  '/en',
];

for (const path of paths) {
  test(`${path} loads cleanly without sideways scroll`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    await page.goto(path, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );

    await expect(page.locator('h1')).toHaveCount(1);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}
