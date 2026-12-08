import { getTranslations } from 'next-intl/server';

import { RegionTabs } from '@/features/tours/components/region-tabs';
import { SearchForm } from '@/features/tours/components/search-form';
import { TourGrid } from '@/features/tours/components/tour-grid';
import { filterTours } from '@/features/tours/filters';
import { parseTourFilters } from '@/features/tours/parse-filters';
import { getTours } from '@/features/tours/tour-repository';

export default async function ToursPage({
  searchParams,
}: PageProps<'/[locale]/turlar'>) {
  const translate = await getTranslations('tours');
  const filters = parseTourFilters(await searchParams);
  const tours = filterTours(await getTours(), filters);
  const status =
    tours.length > 0
      ? translate('found', { count: tours.length })
      : translate('empty');

  return (
    <div className="wrap pt-8">
      <h1 className="mb-5 text-4xl">{translate('title')}</h1>
      <RegionTabs active={filters.region} />
      <SearchForm filters={filters} />
      <h2 className="text-muted my-5 font-sans text-lg font-normal">
        {status}
      </h2>
      <TourGrid tours={tours} />
    </div>
  );
}
