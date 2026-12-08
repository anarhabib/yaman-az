import type { Page } from '@playwright/test';

export async function confirmDelete(page: Page) {
  await page
    .getByRole('alertdialog')
    .getByRole('button', { name: 'Sil' })
    .click();
}
