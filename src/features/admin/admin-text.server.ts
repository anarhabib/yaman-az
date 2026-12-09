import { getMessages } from 'next-intl/server';

import type { AdminText } from './admin-text';

// For server actions and async server components.
export async function getAdminText() {
  return (await getMessages()).admin as unknown as AdminText;
}
