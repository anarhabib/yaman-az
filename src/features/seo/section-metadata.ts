import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/types/tour';

import { buildPageMetadata } from './page-metadata';

type Section = 'tours' | 'news' | 'info' | 'contact';

type RouteParams = Promise<{ locale: string }>;

// The section title is the page title; the site description is shared.
export async function buildSectionMetadata(
  params: RouteParams,
  section: Section,
): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const [sectionText, siteText] = await Promise.all([
    getTranslations({ locale, namespace: section }),
    getTranslations({ locale, namespace: 'meta' }),
  ]);

  return buildPageMetadata({
    locale,
    path: `/${section}`,
    title: sectionText('title'),
    description: siteText('description'),
  });
}

export async function buildHomeMetadata(
  params: RouteParams,
): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const siteText = await getTranslations({ locale, namespace: 'meta' });

  return buildPageMetadata({
    locale,
    path: '',
    title: siteText('title'),
    description: siteText('description'),
    isHome: true,
  });
}
