import type { AdminText } from '../admin-text';
import { parseIdentity, parseTranslations } from './parse-common';
import { checkDepartures, parseDepartures } from './parse-departures';
import { toResult } from './parse-result';
import { readLines, readList, readText } from './read-form';

export function parseTour(form: FormData, adminText: AdminText) {
  const translations = parseTranslations(form, (locale) => ({
    summary: readText(form, `summary.${locale}`),
    included: readLines(form, `included.${locale}`),
    excluded: readLines(form, `excluded.${locale}`),
  }));
  const { errors, ...identity } = parseIdentity(form, translations, adminText);
  const departures = parseDepartures(form);
  const hotelName = readText(form, 'hotelName');
  const stars = Number(readText(form, 'hotelStars'));

  if (!hotelName) errors.push(adminText.errors.hotelRequired);
  if (!(stars >= 1 && stars <= 5)) errors.push(adminText.errors.starsRange);
  errors.push(...checkDepartures(departures, adminText));

  const payload = {
    ...identity,
    country_code: readText(form, 'countryCode'),
    hotel_name: hotelName,
    hotel_stars: stars,
    is_featured: form.get('isFeatured') === 'on',
    translations,
    departures,
    images: readList(form, 'image').filter(Boolean),
  };

  return toResult(payload, errors);
}
