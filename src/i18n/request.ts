import { cookies } from 'next/headers';
import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';

import { panelLocaleCookie, readPanelLocale } from './panel-locale';
import { routing } from './routing';

// The panels (/admin, /partner) have no locale in the address: their language
// comes from a cookie, and their texts are the "admin" and "partner" parts.
async function loadPanelMessages(locale: string) {
  const [admin, partner] = await Promise.all([
    import(`../../messages/admin.${locale}.json`),
    import(`../../messages/partner.${locale}.json`),
  ]);

  return { admin: admin.default, partner: partner.default };
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  if (hasLocale(routing.locales, requested)) {
    const messages = (await import(`../../messages/${requested}.json`)).default;

    return { locale: requested, messages, timeZone: 'Asia/Baku' };
  }

  const locale = readPanelLocale(
    (await cookies()).get(panelLocaleCookie)?.value,
  );

  return {
    locale,
    messages: await loadPanelMessages(locale),
    timeZone: 'Asia/Baku',
  };
});
