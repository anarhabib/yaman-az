import type { Tour } from '@/types/tour';

// Only countries that currently have a tour are offered in the filter.
export function getCountryCodes(tours: Tour[]): string[] {
  return [...new Set(tours.map((tour) => tour.countryCode))].sort();
}
