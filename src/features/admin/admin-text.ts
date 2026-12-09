import { useMessages } from 'next-intl';

import type adminAz from '../../../messages/admin.az.json';

// The texts of the admin panel in the language the staff chose. Every language
// file has the shape of the Azerbaijani one (tests/messages.test.ts checks it).
export type AdminText = typeof adminAz;

// For components, server and client alike.
export function useAdminText() {
  return useMessages().admin as unknown as AdminText;
}
