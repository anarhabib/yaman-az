import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import { Input } from '@/components/ui/input';

import type { TourFilters } from '../filters';
import { PriceField } from './price-field';
import { StarsField } from './stars-field';

export function DateAndPriceFields({ filters }: { filters: TourFilters }) {
  const translate = useTranslations('search');

  return (
    <>
      <Labelled label={translate('from')}>
        <Input type="date" name="from" defaultValue={filters.from} />
      </Labelled>
      <Labelled label={translate('to')}>
        <Input type="date" name="to" defaultValue={filters.to} />
      </Labelled>
      <PriceField value={filters.maxPrice} />
      <StarsField value={filters.stars} />
    </>
  );
}
