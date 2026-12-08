'use client';

import { useLinkStatus } from 'next/link';
import { useTranslations } from 'next-intl';

import { TravelLoader } from './travel-loader';

// Covers the clicked card while its page is still on the way.
export function CardPending() {
  const translate = useTranslations('nav');
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <span className="bg-ink/70 motion-safe:animate-appear absolute inset-0 z-10 grid place-items-center rounded-3xl text-white">
      <TravelLoader label={translate('loading')} className="size-16" />
    </span>
  );
}
