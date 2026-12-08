'use client';

import { useLocale, useTranslations } from 'next-intl';

import { buttonVariants } from '@/components/ui/button';
import { getPathname, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { locales } from '@/types/tour';

const linkClass = cn(
  buttonVariants({ variant: 'ghost', size: 'icon' }),
  'uppercase hover:bg-white/15 hover:text-white aria-current:bg-white aria-current:text-ink',
);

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
            className={linkClass}
          >
            {locale}
          </a>
        </li>
      ))}
    </ul>
  );
}
