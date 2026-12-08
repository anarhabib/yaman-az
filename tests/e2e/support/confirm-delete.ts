import type { Page } from '@playwright/test';

import admin from '../../../messages/admin.az.json';

export async function confirmDelete(page: Page) {
  await page
    .getByRole('alertdialog')
    .getByRole('button', { name: admin.common.delete })
    .click();
}
