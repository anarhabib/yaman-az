import type { Region } from '@/types/tour';

import type { TourFilters } from './filters';

export type SearchParams = Record<string, string | string[] | undefined>;

const regions: Region[] = ['azerbaijan', 'turkey', 'world'];

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function readText(params: SearchParams, key: string): string | undefined {
  const value = params[key];

  return typeof value === 'string' && value !== '' ? value : undefined;
}

function readNumber(params: SearchParams, key: string): number | undefined {
  const value = Number(readText(params, key));

  return Number.isFinite(value) && value > 0 ? value : undefined;
}

function readDate(params: SearchParams, key: string): string | undefined {
  const value = readText(params, key);

  return value && datePattern.test(value) ? value : undefined;
}

export function parseTourFilters(params: SearchParams): TourFilters {
  const region = readText(params, 'region');

  return {
    region: regions.find((candidate) => candidate === region),
    country: readText(params, 'country'),
    from: readDate(params, 'from'),
    to: readDate(params, 'to'),
    maxPrice: readNumber(params, 'maxPrice'),
    stars: readNumber(params, 'stars'),
  };
}
