import { getTranslations } from 'next-intl/server';

import { Hero } from '@/components/layout/hero';
import { buildHomeMetadata } from '@/features/seo/section-metadata';
import { SearchForm } from '@/features/tours/components/search-form';
import { getCountryCodes } from '@/features/tours/country-codes';
import { getTours } from '@/features/tours/tour-repository';

import { HomeHighlights } from './home-highlights';

export function generateMetadata({ params }: PageProps<'/[locale]'>) {
  return buildHomeMetadata(params);
}

export default async function HomePage() {
  const translate = await getTranslations('home');
  const tours = await getTours();

  return (
    <>
      <Hero tours={tours} />
      <div className="wrap mt-4">
        <SearchForm filters={{}} countries={getCountryCodes(tours)} />
      </div>
      <HomeHighlights
        titles={{
          featured: translate('featured'),
          allTours: translate('allTours'),
          news: translate('news'),
          allNews: translate('allNews'),
        }}
      />
    </>
  );
}
