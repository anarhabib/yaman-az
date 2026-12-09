import { type Locale, locales } from '@/types/tour';

// The admin and partner panels have no language in their address (it would
// break the links to them), so the language is kept in a cookie.
export const panelLocaleCookie = 'panel-locale';

// Staff write Azerbaijani; anyone who has not chosen yet reads it too.
export const defaultPanelLocale: Locale = 'az';

export function readPanelLocale(value: string | undefined): Locale {
  return locales.find((locale) => locale === value) ?? defaultPanelLocale;
}
