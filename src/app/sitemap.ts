import type { MetadataRoute } from 'next';

import { getSiteUrl } from '@/config/site';
import { getNews } from '@/features/news/news-repository';
import { languageLinks, localizedPath } from '@/features/seo/page-links';
import { getTours } from '@/features/tours/tour-repository';
import { locales } from '@/types/tour';

// Tours and news change in the admin panel, so the list is built per request.
export const dynamic = 'force-dynamic';

const sectionPaths = ['', '/tours', '/news', '/info', '/contact'];

function entriesFor(path: string): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const languages: Record<string, string> = {};

  for (const [language, link] of Object.entries(languageLinks(path))) {
    languages[language] = `${siteUrl}${link}`;
  }

  return locales.map((locale) => ({
    url: `${siteUrl}${localizedPath(locale, path)}`,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tours, news] = await Promise.all([getTours(), getNews()]);
  const detailPaths = [
    ...tours.map((tour) => `/tours/${tour.slug}`),
    ...news.map((item) => `/news/${item.slug}`),
  ];

  return [...sectionPaths, ...detailPaths].flatMap(entriesFor);
}
