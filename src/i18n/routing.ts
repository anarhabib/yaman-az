import { defineRouting } from 'next-intl/routing';

import { locales } from '@/types/tour';

export const routing = defineRouting({
  locales,
  defaultLocale: 'az',
  localePrefix: 'as-needed',
  // Azerbaijani is the main language, whatever the browser prefers.
  localeDetection: false,
});
