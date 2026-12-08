import Image from 'next/image';
import { notFound } from 'next/navigation';

import { sampleNews } from '@/features/news/sample-news';
import type { Locale } from '@/types/tour';
import { formatDate } from '@/utils/format';

export default async function ArticlePage({
  params,
}: PageProps<'/[locale]/xeberler/[slug]'>) {
  const { slug, ...route } = await params;
  const locale = route.locale as Locale;
  const item = sampleNews.find((candidate) => candidate.slug === slug);
  if (!item) notFound();

  return (
    <article className="wrap max-w-3xl pt-8">
      <p className="text-muted text-base">
        {formatDate(item.publishedAt, locale)}
      </p>
      <h1 className="mb-5 text-4xl">{item.title[locale]}</h1>
      <Image
        src={`/photos/${item.image}`}
        alt=""
        width={960}
        height={640}
        className="mb-5 h-auto w-full rounded-xl"
      />
      <p>{item.body[locale]}</p>
    </article>
  );
}
