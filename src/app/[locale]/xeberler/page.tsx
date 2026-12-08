import { getTranslations } from 'next-intl/server';

import { NewsList } from '@/features/news/news-list';
import { getNews } from '@/features/news/news-repository';

export default async function NewsPage() {
  const translate = await getTranslations('news');
  const news = await getNews();

  return (
    <div className="wrap pt-8">
      <h1 className="mb-5 text-4xl">{translate('title')}</h1>
      <NewsList items={news} />
    </div>
  );
}
