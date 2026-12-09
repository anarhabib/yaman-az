import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';

import { fontClasses } from '@/lib/fonts';

import '../globals.css';

export const metadata: Metadata = {
  title: 'Admin | Yaman',
  robots: { index: false, follow: false },
};

// The panel is outside the locale routing: its language is the staff's choice,
// kept in a cookie.
export default async function AdminRootLayout({
  children,
}: LayoutProps<'/admin'>) {
  return (
    <html
      lang={await getLocale()}
      className={fontClasses}
      data-scroll-behavior="smooth"
    >
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
