'use server';

import { cookies } from 'next/headers';

import { panelLocaleCookie, readPanelLocale } from '@/i18n/panel-locale';

const oneYear = 60 * 60 * 24 * 365;

// Saves the language; the cookie change makes Next render the page again.
export async function setPanelLocale(value: string) {
  (await cookies()).set(panelLocaleCookie, readPanelLocale(value), {
    path: '/',
    maxAge: oneYear,
    sameSite: 'lax',
  });
}
