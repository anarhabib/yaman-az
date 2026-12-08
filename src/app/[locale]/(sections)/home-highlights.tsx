import { SectionHeading } from '@/components/common/section-heading';
import { NewsList } from '@/features/news/news-list';
import { getNews } from '@/features/news/news-repository';
import { TourGrid } from '@/features/tours/components/tour-grid';
import { getRates } from '@/features/tours/rates-repository';
import { getFeaturedTours } from '@/features/tours/tour-repository';

type Titles = Record<'featured' | 'allTours' | 'news' | 'allNews', string>;

export async function HomeHighlights({ titles }: { titles: Titles }) {
  const [tours, rates, news] = await Promise.all([
    getFeaturedTours(),
    getRates(),
    getNews(3),
  ]);

  return (
    <>
      <section className="wrap mt-20">
        <SectionHeading
          title={titles.featured}
          href="/turlar"
          linkLabel={titles.allTours}
        />
        <TourGrid tours={tours} rates={rates} />
      </section>
      <section className="wrap mt-20">
        <SectionHeading
          title={titles.news}
          href="/xeberler"
          linkLabel={titles.allNews}
        />
        <NewsList items={news} />
      </section>
    </>
  );
}
