import Form from 'next/form';
import { useLocale, useTranslations } from 'next-intl';

import { Card, CardContent } from '@/components/ui/card';
import { getPathname } from '@/i18n/navigation';

import type { TourFilters } from '../filters';
import { DateAndPriceFields } from './date-price-fields';
import { PlaceFields } from './place-fields';
import { SearchActions } from './search-actions';

type SearchFormProps = { filters: TourFilters; countries: string[] };

export function SearchForm({ filters, countries }: SearchFormProps) {
  const locale = useLocale();
  const translate = useTranslations('search');
  const action = getPathname({ href: '/turlar', locale });

  // The key resets the fields when the filters in the address change.
  return (
    <Card>
      <CardContent>
        <Form
          key={JSON.stringify(filters)}
          action={action}
          aria-label={translate('title')}
          className="grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          <PlaceFields filters={filters} countries={countries} />
          <DateAndPriceFields filters={filters} />
          <SearchActions />
        </Form>
      </CardContent>
    </Card>
  );
}
