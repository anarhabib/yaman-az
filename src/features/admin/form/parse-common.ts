import { locales } from '@/types/tour';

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
) {
  const errors: string[] = [];
  const title = translations.find((text) => text.locale === 'az')?.title ?? '';
  const slug = slugify(readText(form, 'slug') || title);

  if (!title) errors.push('Azərbaycanca başlıq yazılmalıdır.');
  if (title && !slug) errors.push('Ünvan (slug) latın hərfləri ilə olmalıdır.');

  return {
    id: readText(form, 'id') || null,
    slug,
    status: readText(form, 'status') === 'published' ? 'published' : 'draft',
    errors,
  };
}
