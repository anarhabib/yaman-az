'use client';

import { useLocale } from 'next-intl';
import { useTransition } from 'react';

import { locales } from '@/types/tour';
import { cn } from 'cn';

import { setPanelLocale } from '../actions/locale';

// Each language in its own words, so a reader finds theirs at once.
const names = { az: 'Azərbaycanca', ru: 'Русский', en: 'English' } as const;

type SwitcherProps = { className?: string };

// Three short codes in a quiet row: the language is chosen once, so it does
// not need more room than this.
export function PanelLocaleSwitcher({ className }: SwitcherProps) {
  const current = useLocale();
  const [isPending, startTransition] = useTransition();

  return (
    <ul className={cn('flex items-center', className)}>
      {locales.map((locale) => (
        <li key={locale}>
          <button
            type="button"
            lang={locale}
            aria-label={names[locale]}
            aria-current={locale === current ? 'true' : undefined}
            disabled={isPending}
            onClick={() => startTransition(() => setPanelLocale(locale))}
            className={cn(
              'grid min-h-11 min-w-8 cursor-pointer place-items-center rounded-full px-1 text-xs font-medium uppercase transition-colors',
              locale === current
                ? 'text-current underline underline-offset-4'
                : 'opacity-60 hover:opacity-100',
            )}
          >
            {locale}
          </button>
        </li>
      ))}
    </ul>
  );
}
