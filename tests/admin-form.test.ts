import { describe, expect, it } from 'vitest';

import adminAz from '../messages/admin.az.json';

import { parseNews } from '@/features/admin/form/parse-content';
import { parseTour } from '@/features/admin/form/parse-tour';
import { slugify } from '@/features/admin/form/slug';

function buildForm(fields: Record<string, string>) {
  const form = new FormData();
  for (const [name, value] of Object.entries(fields)) form.append(name, value);

  return form;
}

const tourFields = {
  'title.az': 'Sheki walk',
  'included.az': 'Hotel\n\n Breakfast ',
  countryCode: 'AZ',
  hotelName: 'Karvansaray',
  hotelStars: '4',
  departureStart: '2027-03-01',
  departureEnd: '2027-03-03',
  departurePrice: '220',
  departureCurrency: 'AZN',
};

describe('slugify', () => {
  it('turns Azerbaijani letters into Latin ones', () => {
    expect(slugify('Şəki, İçərişəhər & Göygöl!')).toBe(
      'seki-iceriseher-goygol',
    );
  });

  it('returns nothing when no Latin letters remain', () => {
    expect(slugify('Тур')).toBe('');
  });
});

function parseTourFields(fields: Record<string, string>) {
  return parseTour(buildForm(fields), adminAz);
}

describe('parseTour', () => {
  it('builds the payload and skips empty languages', () => {
    const result = parseTourFields(tourFields);

    expect(result).toMatchObject({
      ok: true,
      payload: {
        id: null,
        slug: 'sheki-walk',
        status: 'draft',
        translations: [{ locale: 'az', included: ['Hotel', 'Breakfast'] }],
        departures: [{ price: 220, currency: 'AZN' }],
        images: [],
      },
    });
  });

  it.each([
    ['title.az', ''],
    ['hotelName', ''],
    ['hotelStars', '6'],
    ['departureEnd', '2027-02-28'],
    ['departurePrice', '0'],
    ['departureCurrency', 'GBP'],
    ['departureId', '450'],
  ])('rejects a wrong %s', (name, value) => {
    const result = parseTourFields({ ...tourFields, [name]: value });

    expect(result.ok).toBe(false);
  });
});

describe('parseNews', () => {
  const fields = { 'title.az': 'Fresh news', publishedAt: '2027-01-05' };

  it('builds the payload', () => {
    expect(parseNews(buildForm(fields), adminAz)).toMatchObject({
      ok: true,
      payload: {
        slug: 'fresh-news',
        published_at: '2027-01-05',
        image_path: null,
      },
    });
  });

  it('requires a publish date', () => {
    const result = parseNews(buildForm({ 'title.az': 'Fresh news' }), adminAz);

    expect(result.ok).toBe(false);
  });
});
