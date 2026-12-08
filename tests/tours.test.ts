import { describe, expect, it } from 'vitest';

import { getAvailableTours } from '@/features/tours/availability';
import { filterTours } from '@/features/tours/filters';
import { parseTourFilters } from '@/features/tours/parse-filters';
import type { Tour } from '@/types/tour';
import { getBakuToday } from '@/utils/baku-date';

import { buildTour } from './tour-factory';

const departure = (startDate: string, price = 100) => ({
  id: startDate,
  startDate,
  endDate: startDate,
  price,
  currency: 'AZN' as const,
});

const slugs = (tours: Tour[]) => tours.map((tour) => tour.slug);

describe('tour availability', () => {
  it('hides a tour once its start date has passed', () => {
    const past = buildTour('past', [departure('2027-01-09')]);
    const today = buildTour('today', [departure('2027-01-10')]);

    const visible = getAvailableTours([past, today], '2027-01-10');

    expect(slugs(visible)).toEqual(['today']);
  });

  it('uses the Baku calendar day, not UTC', () => {
    const lateEveningUtc = new Date('2027-01-09T21:00:00Z');

    expect(getBakuToday(lateEveningUtc)).toBe('2027-01-10');
  });
});

describe('tour filters', () => {
  it('needs one departure to match both date and price', () => {
    const tour = buildTour('mixed', [
      departure('2027-02-01', 900),
      departure('2027-06-01', 100),
    ]);

    const result = filterTours(
      [tour],
      { to: '2027-03-01', maxPrice: 500 },
      { AZN: 1, USD: 1.7, EUR: 1.95 },
    );

    expect(result).toEqual([]);
  });

  it('ignores invalid query values', () => {
    const filters = parseTourFilters({
      region: 'mars',
      from: 'soon',
      stars: '-1',
    });

    expect(Object.values(filters).filter(Boolean)).toEqual([]);
  });
});
