'use client';

import { useLinkStatus } from 'next/link';
import { useTranslations } from 'next-intl';

// A ring round the chosen language, only while its page is really on the way.
export function LocalePending() {
  const translate = useTranslations('nav');
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <span role="status" className="motion-safe:animate-appear absolute inset-0">
      <span
        aria-hidden
        className="border-primary absolute inset-0 rounded-full border-2 border-t-transparent motion-safe:animate-spin"
      />
      <span className="sr-only">{translate('loading')}</span>
    </span>
  );
}
