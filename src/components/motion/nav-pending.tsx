'use client';

import { useLinkStatus } from 'next/link';
import { useTranslations } from 'next-intl';

import { TravelLoader } from './travel-loader';

// Hangs under the navbar while a clicked page is still on the way.
export function NavPending() {
  const translate = useTranslations('nav');
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <span className="bg-ink motion-safe:animate-appear absolute top-full left-1/2 mt-3 -translate-x-1/2 rounded-full p-4 text-white shadow-xl">
      <TravelLoader label={translate('loading')} className="size-14" />
    </span>
  );
}
