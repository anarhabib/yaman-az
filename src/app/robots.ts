import type { MetadataRoute } from 'next';

import { getSiteUrl } from '@/config/site';
import { localizedPath } from '@/features/seo/page-links';
import { locales } from '@/types/tour';

// Pages that need an account or hold nothing for a search engine.
const privateSections = [
  '/account',
  '/login',
  '/register',
  '/forgot-password',
  '/new-password',
  '/confirm',
];

function privatePaths(): string[] {
  const localized = locales.flatMap((locale) =>
    privateSections.map((section) => localizedPath(locale, section)),
  );

  return ['/admin', '/partner', ...localized];
}

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: privatePaths() },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
