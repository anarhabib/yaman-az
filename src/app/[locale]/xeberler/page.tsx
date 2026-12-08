import { getTranslations } from 'next-intl/server';

import { NewsList } from '@/features/news/news-list';
import { sampleNews } from '@/features/news/sample-news';

export default async function NewsPage() {
  const translate = await getTranslations('news');

  return (
    <div className="wrap pt-8">
      <h1 className="mb-5 text-4xl">{translate('title')}</h1>
      <NewsList items={sampleNews} />
    </div>
  );
}
