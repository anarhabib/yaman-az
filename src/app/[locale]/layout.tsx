import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { Toaster } from '@/components/ui/sonner';
import { routing } from '@/i18n/routing';
import { fontClasses } from '@/lib/fonts';

import '../globals.css';

// Tour visibility depends on today's date, so pages render per request.
export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const translate = await getTranslations('meta');

  return { title: translate('title'), description: translate('description') };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const translate = await getTranslations('toast');

  return (
    <html lang={locale} className={fontClasses} data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider>
          <Toaster containerAriaLabel={translate('region')} />
          <SiteHeader />
          <main id="content">{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
