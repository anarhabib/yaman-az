import { getMessages } from 'next-intl/server';

import type { PartnerText } from './partner-text';

// For server actions, route handlers and async server components.
export async function getPartnerText() {
  return (await getMessages()).partner as unknown as PartnerText;
}
