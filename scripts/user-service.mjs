import { assertOk } from './admin-client.mjs';

// Shared by the create-user script and the browser tests.
export async function createUserWithRole(client, { email, password, role }) {
  const created = await client.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  const { user } = assertOk(created, 'create user');
  const updated = await client
    .from('user_roles')
    .update({ role })
    .eq('user_id', user.id);
  assertOk(updated, 'set role');

  return user.id;
}
