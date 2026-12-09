import { getLocale } from 'next-intl/server';

import type { Locale } from '@/types/tour';

// The language of the panel, for dates and money, in server code.
export async function getPanelLocale() {
  return (await getLocale()) as Locale;
}
