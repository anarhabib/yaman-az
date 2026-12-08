import { useLocale, useTranslations } from 'next-intl';

import { getPathname } from '@/i18n/navigation';

import type { TourFilters } from '../filters';
import { DateAndPriceFields } from './date-price-fields';
import { PlaceFields } from './place-fields';

type SearchFormProps = { filters: TourFilters; countries: string[] };

export function SearchForm({ filters, countries }: SearchFormProps) {
  const locale = useLocale();
  const translate = useTranslations('search');
  const action = getPathname({ href: '/turlar', locale });

  // The key resets the fields when the filters in the address change.
  return (
    <form
      key={JSON.stringify(filters)}
      action={action}
      aria-label={translate('title')}
      className="border-line grid rounded-xl border bg-white p-4 shadow-lg grid-cols-2 gap-3 lg:grid-cols-4"
    >
      <PlaceFields filters={filters} countries={countries} />
      <DateAndPriceFields filters={filters} />
      <button
        type="submit"
        className="button-primary col-span-2 self-end sm:col-span-1"
      >
        {translate('submit')}
      </button>
      <a
        href={action}
        className="text-link col-span-2 justify-center self-end sm:col-span-1"
      >
        {translate('reset')}
      </a>
    </form>
  );
}
