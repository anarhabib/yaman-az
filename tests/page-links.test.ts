import { describe, expect, it } from 'vitest';

import {
  languageLinks,
  localizedPath,
  pageAlternates,
} from '@/features/seo/page-links';

describe('localizedPath', () => {
  it('leaves Azerbaijani without a prefix', () => {
    expect(localizedPath('az', '/tours')).toBe('/tours');
    expect(localizedPath('az', '')).toBe('/');
  });

  it('prefixes the other languages', () => {
    expect(localizedPath('ru', '/tours')).toBe('/ru/tours');
    expect(localizedPath('en', '')).toBe('/en');
  });
});

describe('languageLinks', () => {
  it('lists every language and points x-default to Azerbaijani', () => {
    expect(languageLinks('/news')).toEqual({
      az: '/news',
      ru: '/ru/news',
      en: '/en/news',
      'x-default': '/news',
    });
  });
});

describe('pageAlternates', () => {
  it('uses the page of the current language as canonical', () => {
    expect(pageAlternates('en', '/info').canonical).toBe('/en/info');
  });
});
