import { randomUUID } from 'node:crypto';

import { assertOk, createAdminClient } from '../../../scripts/admin-client.mjs';
import { createUserWithRole } from '../../../scripts/user-service.mjs';

export type TestUser = { id: string; email: string; password: string };

process.loadEnvFile('.env');

export const database = createAdminClient();

// The password is random on every run and is never written anywhere.
export async function createTestUser(role: string): Promise<TestUser> {
  const email = `e2e-${randomUUID()}@example.com`;
  const password = `Aa1!${randomUUID()}`;
  const id = await createUserWithRole(database, { email, password, role });

  return { id, email, password };
}

export async function deleteTestUser(user: TestUser) {
  assertOk(await database.auth.admin.deleteUser(user.id), 'delete user');
}
