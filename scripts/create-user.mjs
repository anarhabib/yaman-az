import { createAdminClient } from './admin-client.mjs';
import { createUserWithRole } from './user-service.mjs';

const roles = ['customer', 'partner', 'manager', 'admin'];
const [email, role = 'admin'] = process.argv.slice(2);
const password = process.env.NEW_USER_PASSWORD;

if (!email || !roles.includes(role) || !password) {
  throw new Error(
    'Usage: set NEW_USER_PASSWORD, then npm run user:create -- <email> [role]',
  );
}

await createUserWithRole(createAdminClient(), { email, password, role });
console.log(`Created ${role}: ${email}`);
