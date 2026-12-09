import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';

import { Toaster } from '@/components/ui/sonner';
import { getPartnerText } from '@/features/partner/partner-text.server';
import { fontClasses } from '@/lib/fonts';

import '../globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const partnerText = await getPartnerText();

  return {
    title: partnerText.meta.title,
    robots: { index: false, follow: false },
  };
}

// The panel is outside the locale routing: its language is the worker's
// choice, kept in a cookie.
export default async function PartnerRootLayout({
  children,
}: LayoutProps<'/partner'>) {
  return (
    <html
      lang={await getLocale()}
      className={fontClasses}
      data-scroll-behavior="smooth"
    >
      <body>
        <NextIntlClientProvider>
          {children}
          <Toaster />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
