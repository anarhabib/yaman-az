import { adminText } from '../admin-text';
import { parseIdentity, parseTranslations } from './parse-common';
import { toResult } from './parse-result';
import { readText } from './read-form';

function parseArticle(form: FormData) {
  const translations = parseTranslations(form, (locale) => ({
    body: readText(form, `body.${locale}`),
  }));

  return { translations, ...parseIdentity(form, translations) };
}

export function parseNews(form: FormData) {
  const { errors, ...article } = parseArticle(form);
  const publishedAt = readText(form, 'publishedAt');

  if (!publishedAt) errors.push(adminText.errors.publishedAtRequired);

  const payload = {
    ...article,
    published_at: publishedAt,
    image_path: readText(form, 'image') || null,
  };

  return toResult(payload, errors);
}

export function parseInfoPage(form: FormData) {
  const { errors, ...article } = parseArticle(form);
  const sortOrder = Number(readText(form, 'sortOrder') || 0);

  if (!Number.isInteger(sortOrder))
    errors.push(adminText.errors.sortOrderInteger);

  return toResult({ ...article, sort_order: sortOrder }, errors);
}
