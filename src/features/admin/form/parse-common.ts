import { locales } from '@/types/tour';

import type { AdminText } from '../admin-text';
import { readText } from './read-form';
import { slugify } from './slug';

// A language is saved only when it has a title; Azerbaijani is required.
export function parseTranslations<Fields>(
  form: FormData,
  readFields: (locale: string) => Fields,
) {
  return locales
    .map((locale) => ({
      locale,
      title: readText(form, `title.${locale}`),
      ...readFields(locale),
    }))
    .filter((translation) => translation.title !== '');
}

export function parseIdentity(
  form: FormData,
  translations: { locale: string; title: string }[],
  adminText: AdminText,
) {
  const errors: string[] = [];
  const title = translations.find((text) => text.locale === 'az')?.title ?? '';
  const slug = slugify(readText(form, 'slug') || title);

  if (!title) errors.push(adminText.errors.titleRequired);
  if (title && !slug) errors.push(adminText.errors.slugLatin);

  return {
    id: readText(form, 'id') || null,
    slug,
    status: readText(form, 'status') === 'published' ? 'published' : 'draft',
    errors,
  };
}
