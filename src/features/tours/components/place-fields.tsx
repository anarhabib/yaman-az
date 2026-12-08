import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/ui/labelled';

import type { TourFilters } from '../filters';

const regions = ['azerbaijan', 'turkey', 'world'] as const;

const countries = ['AZ', 'TR', 'AE', 'IT'] as const;

export function PlaceFields({ filters }: { filters: TourFilters }) {
  const translate = useTranslations();

  return (
    <>
      <Labelled label={translate('search.region')}>
        <select name="region" defaultValue={filters.region} className="field">
          <option value="">{translate('search.anyRegion')}</option>
          {regions.map((region) => (
            <option key={region} value={region}>
              {translate(`regions.${region}`)}
            </option>
          ))}
        </select>
      </Labelled>
      <Labelled label={translate('search.country')}>
        <select name="country" defaultValue={filters.country} className="field">
          <option value="">{translate('search.anyCountry')}</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {translate(`countries.${country}`)}
            </option>
          ))}
        </select>
      </Labelled>
    </>
  );
}
