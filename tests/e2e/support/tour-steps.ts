import { expect, type Page } from '@playwright/test';

import { assertOk } from '../../../scripts/admin-client.mjs';
import { confirmDelete } from './confirm-delete';
import { database } from './test-users';

async function fillDeparture(page: Page) {
  const nextYear = new Date().getFullYear() + 1;

  await page.getByRole('button', { name: 'Tarix əlavə et' }).click();
  await page.getByLabel('Başlama').fill(`${nextYear}-06-10`);
  await page.getByLabel('Bitmə').fill(`${nextYear}-06-15`);
  await page.getByLabel('Qiymət', { exact: true }).fill('450');
}

// Fills the title, then closes the panel again before saving.
async function fillRussianTitle(page: Page, title: string) {
  const toggle = page.getByRole('button', { name: 'Rusca' });

  await toggle.click();
  await page.locator('[name="title.ru"]').fill(title);
  await toggle.click();
  await expect(page.locator('[name="title.ru"]')).toBeHidden();
}

// A "world" country, so the other tests' region counts stay the same.
export async function createTour(page: Page, title: string) {
  await page.goto('/admin/turlar/yeni');
  await page.getByLabel('Ölkə').selectOption('FR');
  await page.getByLabel('Otelin adı').fill('Test Hotel');
  await page.getByLabel('Status').selectOption('published');
  await page.getByLabel('Başlıq', { exact: true }).first().fill(title);
  await fillRussianTitle(page, `${title} ru`);
  await fillDeparture(page);
  await page.getByLabel('Şəkil yüklə').setInputFiles('public/photos/rome.jpg');
  await expect(page.getByRole('button', { name: 'Çıxar' })).toBeVisible();
  await page.getByRole('button', { name: 'Yadda saxla' }).click();
  await expect(page).toHaveURL(/\/admin\/turlar$/);
}

export async function expectInCatalogue(page: Page, title: string) {
  await page.goto('/turlar?region=world');
  const card = page.getByRole('article').filter({ hasText: title });
  await card.scrollIntoViewIfNeeded();

  // A broken picture has no natural width.
  await expect
    .poll(() =>
      card.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth),
    )
    .toBeGreaterThan(0);
}

export async function renameTour(page: Page, from: string, to: string) {
  await page.goto('/admin/turlar');
  await page.getByRole('link', { name: from }).click();
  await page.getByLabel('Başlıq', { exact: true }).first().fill(to);
  await page.getByRole('button', { name: 'Yadda saxla' }).click();
  await expect(page).toHaveURL(/\/admin\/turlar$/);
}

export async function deleteTour(page: Page, title: string) {
  await page.goto('/admin/turlar');
  await page.getByRole('link', { name: title }).click();
  // Departure rows have their own "Sil"; the tour's button comes last.
  await page.getByRole('button', { name: 'Sil' }).last().click();
  await confirmDelete(page);
  await expect(page).toHaveURL(/\/admin\/turlar$/);
}

// Clears what a failed run would leave behind.
export async function removeTourData(slug: string) {
  assertOk(await database.from('tours').delete().eq('slug', slug), 'cleanup');
}
