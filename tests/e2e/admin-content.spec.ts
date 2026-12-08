import { randomUUID } from 'node:crypto';

import { expect, type Page, test } from '@playwright/test';

import adminText from '../../messages/admin.az.json';
import { confirmDelete } from './support/confirm-delete';
import { signIn } from './support/sign-in';
import {
  createTestUser,
  database,
  deleteTestUser,
  type TestUser,
} from './support/test-users';

const suffix = randomUUID().slice(0, 8);
const sections = [
  { table: 'news', admin: '/admin/news', site: '/news' },
  { table: 'info_pages', admin: '/admin/info', site: '/info' },
] as const;
let admin: TestUser;

test.beforeAll(async () => {
  admin = await createTestUser('admin');
});

test.afterAll(async () => {
  for (const { table } of sections) {
    await database.from(table).delete().like('slug', `%${suffix}`);
  }
  await deleteTestUser(admin);
});

async function publish(page: Page, path: string, title: string) {
  await page.goto(`${path}/new`);
  await page.getByLabel(adminText.status.label).selectOption('published');
  await page.locator('[name="title.az"]').fill(title);
  await page.locator('[name="body.az"]').fill('Test body');

  const date = page.locator('[name="publishedAt"]');
  if ((await date.count()) > 0) await date.fill('2026-01-15');
  await page.getByRole('button', { name: adminText.common.save }).click();
  await expect(page).toHaveURL(new RegExp(`${path}$`));
}

async function remove(page: Page, path: string, title: string) {
  await page.goto(path);
  await page.getByRole('link', { name: title }).click();
  await page.getByRole('button', { name: adminText.common.delete }).click();
  await confirmDelete(page);
  await expect(page).toHaveURL(new RegExp(`${path}$`));
}

for (const section of sections) {
  test(`${section.table}: publish, see on the site, delete`, async ({
    page,
  }) => {
    const title = `Test ${section.table.replace('_', ' ')} ${suffix}`;
    await signIn(page, admin);
    await expect(page).not.toHaveURL(/login/);

    await publish(page, section.admin, title);
    await page.goto(section.site);
    await expect(page.getByText(title)).toBeVisible();

    await remove(page, section.admin, title);
    await page.goto(section.site);
    await expect(page.getByText(title)).toHaveCount(0);
  });
}
