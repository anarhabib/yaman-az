import { SectionHeading } from '@/components/ui/section-heading';
import { NewsList } from '@/features/news/news-list';
import { sampleNews } from '@/features/news/sample-news';
import { TourGrid } from '@/features/tours/components/tour-grid';
import { getFeaturedTours } from '@/features/tours/tour-repository';

type Titles = Record<'featured' | 'allTours' | 'news' | 'allNews', string>;

export async function HomeHighlights({ titles }: { titles: Titles }) {
  const tours = await getFeaturedTours();

  return (
    <>
      <section className="wrap mt-14">
        <SectionHeading
          title={titles.featured}
          href="/turlar"
          linkLabel={titles.allTours}
        />
        <TourGrid tours={tours} />
      </section>
      <section className="wrap mt-14">
        <SectionHeading
          title={titles.news}
          href="/xeberler"
          linkLabel={titles.allNews}
        />
        <NewsList items={sampleNews} />
      </section>
    </>
  );
}
