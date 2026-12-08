import type { TourFilters } from '../filters';
import { CountryFilter } from './country-filter';
import { RegionFilter } from './region-filter';

type PlaceFieldsProps = { filters: TourFilters; countries: string[] };

export function PlaceFields({ filters, countries }: PlaceFieldsProps) {
  return (
    <>
      <RegionFilter value={filters.region} />
      <CountryFilter value={filters.country} countries={countries} />
    </>
  );
}
