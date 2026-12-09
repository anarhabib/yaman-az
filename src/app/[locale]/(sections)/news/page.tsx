import { getTranslations } from 'next-intl/server';

import { PageHero } from '@/components/common/page-hero';
import { NewsList } from '@/features/news/news-list';
import { getNews } from '@/features/news/news-repository';
import { buildSectionMetadata } from '@/features/seo/section-metadata';

export function generateMetadata({ params }: PageProps<'/[locale]/news'>) {
  return buildSectionMetadata(params, 'news');
}

export default async function NewsPage() {
  const translate = await getTranslations('news');
  const news = await getNews();

  return (
    <>
      <PageHero title={translate('title')} image="/photos/baku-bay.jpg" />
      <div className="wrap mt-8">
        <NewsList items={news} />
      </div>
    </>
  );
}
