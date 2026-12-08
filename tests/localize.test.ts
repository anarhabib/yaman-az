import { describe, expect, it } from 'vitest';

import { localize } from '@/utils/localize';

const rows = [
  { locale: 'az', title: 'Roma', list: ['Otel'] },
  { locale: 'ru', title: 'Rim', list: [] },
];

describe('localize', () => {
  it('falls back to Azerbaijani for a missing or empty translation', () => {
    const titles = localize(rows, (row) => row.title, '');
    const lists = localize(rows, (row) => row.list, []);

    expect(titles).toEqual({ az: 'Roma', ru: 'Rim', en: 'Roma' });
    expect(lists.ru).toEqual(['Otel']);
  });

  it('uses the empty value when there are no rows', () => {
    const titles = localize([], () => 'x', '');

    expect(titles).toEqual({ az: '', ru: '', en: '' });
  });
});
