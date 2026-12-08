import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/ui/labelled';

import type { TourFilters } from '../filters';
import { PriceField } from './price-field';
import { StarsField } from './stars-field';

export function DateAndPriceFields({ filters }: { filters: TourFilters }) {
  const translate = useTranslations('search');

  return (
    <>
      <Labelled label={translate('from')}>
        <input
          type="date"
          name="from"
          defaultValue={filters.from}
          className="field"
        />
      </Labelled>
      <Labelled label={translate('to')}>
        <input
          type="date"
          name="to"
          defaultValue={filters.to}
          className="field"
        />
      </Labelled>
      <PriceField value={filters.maxPrice} />
      <StarsField value={filters.stars} />
    </>
  );
}
