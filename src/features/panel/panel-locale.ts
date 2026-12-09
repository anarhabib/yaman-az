import { useLocale } from 'next-intl';

import type { Locale } from '@/types/tour';

// The language of the panel, for dates and money, in components.
export function usePanelLocale() {
  return useLocale() as Locale;
}
