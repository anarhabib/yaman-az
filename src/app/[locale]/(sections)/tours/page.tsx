import { getTranslations } from 'next-intl/server';

import { PageHero } from '@/components/common/page-hero';
import { RegionTabs } from '@/features/tours/components/region-tabs';
import { SearchForm } from '@/features/tours/components/search-form';
import { TourGrid } from '@/features/tours/components/tour-grid';
import { getCountryCodes } from '@/features/tours/country-codes';
import { filterTours } from '@/features/tours/filters';
import { parseTourFilters } from '@/features/tours/parse-filters';
import { buildSectionMetadata } from '@/features/seo/section-metadata';
import { getRates } from '@/features/tours/rates-repository';
import { getTours } from '@/features/tours/tour-repository';

export function generateMetadata({ params }: PageProps<'/[locale]/tours'>) {
  return buildSectionMetadata(params, 'tours');
}

export default async function ToursPage({
  searchParams,
}: PageProps<'/[locale]/tours'>) {
  const translate = await getTranslations('tours');
  const filters = parseTourFilters(await searchParams);
  const [allTours, rates] = await Promise.all([getTours(), getRates()]);
  const tours = filterTours(allTours, filters, rates);
  const status =
    tours.length > 0
      ? translate('found', { count: tours.length })
      : translate('empty');

  return (
    <>
      <PageHero title={translate('title')} image="/photos/cappadocia.jpg" />
      <div className="wrap mt-6">
        <RegionTabs active={filters.region} />
        <SearchForm filters={filters} countries={getCountryCodes(allTours)} />
        <h2 className="text-muted-foreground my-6 text-lg font-normal">
          {status}
        </h2>
        <TourGrid tours={tours} rates={rates} />
      </div>
    </>
  );
}
