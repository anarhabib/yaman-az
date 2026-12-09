import { describe, expect, it } from 'vitest';

import adminAz from '../messages/admin.az.json';
import adminEn from '../messages/admin.en.json';
import adminRu from '../messages/admin.ru.json';
import az from '../messages/az.json';
import en from '../messages/en.json';
import partnerAz from '../messages/partner.az.json';
import partnerEn from '../messages/partner.en.json';
import partnerRu from '../messages/partner.ru.json';
import ru from '../messages/ru.json';

function listKeys(node: object, prefix = ''): string[] {
  return Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'object'
      ? listKeys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

// The variables of a text ({name}, {count, plural, ...}) must be the same in every language.
function listVariables(text: string): string {
  const names = [...text.matchAll(/\{(\w+)/g)].map((match) => match[1]);

  return [...new Set(names)].sort().join(',');
}

function listPlaceholders(node: object): string[] {
  return Object.entries(node)
    .flatMap(([key, value]) =>
      typeof value === 'object'
        ? listPlaceholders(value)
        : [`${key}:${listVariables(value)}`],
    )
    .sort();
}

const panelSets = [
  ['the admin panel', adminAz, { ru: adminRu, en: adminEn }],
  ['the partner panel', partnerAz, { ru: partnerRu, en: partnerEn }],
] as const;

describe('message files of the site', () => {
  it.each([
    ['ru', ru],
    ['en', en],
  ])('%s has the same texts as az', (_locale, messages) => {
    expect(listKeys(messages).sort()).toEqual(listKeys(az).sort());
  });
});

describe.each(panelSets)('message files of %s', (_name, base, others) => {
  it.each(Object.entries(others))(
    '%s has the same texts as az',
    (_locale, messages) => {
      expect(listKeys(messages).sort()).toEqual(listKeys(base).sort());
    },
  );

  it.each(Object.entries(others))(
    '%s keeps the {variables} of az',
    (_locale, messages) => {
      expect(listPlaceholders(messages)).toEqual(listPlaceholders(base));
    },
  );
});
