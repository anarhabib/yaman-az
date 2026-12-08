'use client';

import { useLocale, useTranslations } from 'next-intl';

import { getPathname, usePathname } from '@/i18n/navigation';
import { locales } from '@/types/tour';

export function LocaleSwitcher() {
  const translate = useTranslations('nav');
  const activeLocale = useLocale();
  const pathname = usePathname();

  // A full page load, because the language lives on the <html> element.
  return (
    <ul aria-label={translate('language')} className="flex gap-1">
      {locales.map((locale) => (
        <li key={locale}>
          <a
            href={getPathname({ href: pathname, locale })}
            hrefLang={locale}
            aria-current={locale === activeLocale ? 'true' : undefined}
            className="text-muted aria-current:bg-brand-soft aria-current:text-brand-ink grid size-11 place-items-center rounded-lg text-base font-semibold uppercase"
          >
            {locale}
          </a>
        </li>
      ))}
    </ul>
  );
}
