import { routing } from '@/i18n/routing';
import { type Locale, locales } from '@/types/tour';

// Azerbaijani has no prefix, the other languages do (localePrefix as-needed).
export function localizedPath(locale: Locale, path: string): string {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;

  return `${prefix}${path}` || '/';
}

export function languageLinks(path: string): Record<string, string> {
  const links: Record<string, string> = {};

  for (const locale of locales) links[locale] = localizedPath(locale, path);
  links['x-default'] = localizedPath(routing.defaultLocale, path);

  return links;
}

export function pageAlternates(locale: Locale, path: string) {
  return {
    canonical: localizedPath(locale, path),
    languages: languageLinks(path),
  };
}
