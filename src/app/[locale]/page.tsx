import { getTranslations } from 'next-intl/server';

import { Hero } from '@/components/layout/hero';
import { SearchForm } from '@/features/tours/components/search-form';
import { getTours } from '@/features/tours/tour-repository';
import { getCountryCodes } from '@/features/tours/country-codes';

import { HomeHighlights } from './home-highlights';

export default async function HomePage() {
  const translate = await getTranslations('home');
  const countries = getCountryCodes(await getTours());

  return (
    <>
      <Hero />
      <div className="wrap relative -mt-14">
        <SearchForm filters={{}} countries={countries} />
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
