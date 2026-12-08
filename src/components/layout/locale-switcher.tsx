'use client';

import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';

import { buttonVariants } from '@/components/ui/button';
import { getPathname, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { locales } from '@/types/tour';

import { LocaleLink } from './locale-link';

const linkClass = cn(
  buttonVariants({ variant: 'ghost', size: 'icon' }),
  'relative uppercase hover:bg-white/15 hover:text-white aria-current:bg-white aria-current:text-ink',
);

export function LocaleSwitcher() {
  const translate = useTranslations('nav');
  const activeLocale = useLocale();
  const pathname = usePathname();
  // Filters and the chosen tab survive the switch.
  const query = useSearchParams().toString();
  const suffix = query ? `?${query}` : '';

  return (
    <ul aria-label={translate('language')} className="flex gap-1">
      {locales.map((locale) => (
        <li key={locale}>
          <LocaleLink
            href={getPathname({ href: pathname, locale }) + suffix}
            hrefLang={locale}
            aria-current={locale === activeLocale ? 'true' : undefined}
            className={linkClass}
          >
            {locale}
          </LocaleLink>
        </li>
      ))}
    </ul>
  );
}
