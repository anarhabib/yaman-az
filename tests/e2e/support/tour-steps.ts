import { expect, type Page } from '@playwright/test';

import admin from '../../../messages/admin.az.json';
import { assertOk } from '../../../scripts/admin-client.mjs';
import { confirmDelete } from './confirm-delete';
import { database } from './test-users';

async function fillDeparture(page: Page) {
  const nextYear = new Date().getFullYear() + 1;

  await page.getByRole('button', { name: admin.departures.add }).click();
  await page.getByLabel(admin.departures.start).fill(`${nextYear}-06-10`);
  await page.getByLabel(admin.departures.end).fill(`${nextYear}-06-15`);
  await page.getByLabel(admin.departures.price, { exact: true }).fill('450');
}

// Fills the title, then closes the panel again before saving.
async function fillRussianTitle(page: Page, title: string) {
  const toggle = page.getByRole('button', { name: admin.languages.ru });

  await toggle.click();
  await page.locator('[name="title.ru"]').fill(title);
  await toggle.click();
  await expect(page.locator('[name="title.ru"]')).toBeHidden();
}

// A "world" country, so the other tests' region counts stay the same.
export async function createTour(page: Page, title: string) {
  await page.goto('/admin/tours/new');
  await page.getByLabel(admin.tour.country).selectOption('FR');
  await page.getByLabel(admin.tour.hotelName).fill('Test Hotel');
  await page.getByLabel(admin.status.label).selectOption('published');
  await page
    .getByLabel(admin.fields.title, { exact: true })
    .first()
    .fill(title);
  await fillRussianTitle(page, `${title} ru`);
  await fillDeparture(page);
  await page
    .getByLabel(admin.images.upload)
    .setInputFiles('supabase/seed-data/photos/rome.jpg');
  await expect(
    page.getByRole('button', { name: admin.images.remove }),
  ).toBeVisible();
  await page.getByRole('button', { name: admin.common.save }).click();
  await expect(page).toHaveURL(/\/admin\/tours$/);
}

export async function expectInCatalogue(page: Page, title: string) {
  await page.goto('/tours?region=world');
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
  await page.goto('/admin/tours');
  await page.getByRole('link', { name: from }).click();
  await page.getByLabel(admin.fields.title, { exact: true }).first().fill(to);
  await page.getByRole('button', { name: admin.common.save }).click();
  await expect(page).toHaveURL(/\/admin\/tours$/);
}

export async function deleteTour(page: Page, title: string) {
  await page.goto('/admin/tours');
  await page.getByRole('link', { name: title }).click();
  // Departure rows have their own delete button; the tour's button comes last.
  await page.getByRole('button', { name: admin.common.delete }).last().click();
  await confirmDelete(page);
  await expect(page).toHaveURL(/\/admin\/tours$/);
}

// Clears what a failed run would leave behind.
export async function removeTourData(slug: string) {
  assertOk(await database.from('tours').delete().eq('slug', slug), 'cleanup');
}
