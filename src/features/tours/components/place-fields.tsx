import { useLocale, useTranslations } from 'next-intl';

import { Labelled } from '@/components/ui/labelled';

import { regions } from '@/types/tour';
import { getCountryName } from '@/utils/country-name';

import type { TourFilters } from '../filters';

type PlaceFieldsProps = { filters: TourFilters; countries: string[] };

export function PlaceFields({ filters, countries }: PlaceFieldsProps) {
  const translate = useTranslations();
  const locale = useLocale();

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
              {getCountryName(country, locale)}
            </option>
          ))}
        </select>
      </Labelled>
    </>
  );
}
