import type { Metadata } from 'next';

import { siteName } from '@/config/site';
import type { Locale } from '@/types/tour';

import { localizedPath, pageAlternates } from './page-links';

export const defaultShareImage = '/brand/logo.png';

type PageMetadataInput = {
  locale: Locale;
  path: string;
  title: string;
  description?: string;
  image?: string;
  // The home page already carries the site name in its title.
  isHome?: boolean;
};

// A page sets openGraph as a whole, so it repeats the site-wide fields.
export function buildPageMetadata(input: PageMetadataInput): Metadata {
  const { locale, path, title, description, image, isHome } = input;

  return {
    title: isHome ? { absolute: title } : title,
    description,
    alternates: pageAlternates(locale, path),
    openGraph: {
      type: 'website',
      siteName,
      locale,
      title,
      description,
      url: localizedPath(locale, path),
      images: [image ?? defaultShareImage],
    },
  };
}
