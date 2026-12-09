import { notFound } from 'next/navigation';

import { PageHero } from '@/components/common/page-hero';
import { Card, CardContent } from '@/components/ui/card';
import { getNews } from '@/features/news/news-repository';
import { buildPageMetadata } from '@/features/seo/page-metadata';
import type { Locale } from '@/types/tour';
import { formatDate } from '@/utils/format';

const descriptionLength = 160;

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/news/[slug]'>) {
  const { slug, ...route } = await params;
  const locale = route.locale as Locale;
  const item = (await getNews()).find((candidate) => candidate.slug === slug);
  if (!item) return {};

  return buildPageMetadata({
    locale,
    path: `/news/${slug}`,
    title: item.title[locale],
    description: item.body[locale].slice(0, descriptionLength),
    image: item.image ?? undefined,
  });
}

export default async function ArticlePage({
  params,
}: PageProps<'/[locale]/news/[slug]'>) {
  const { slug, ...route } = await params;
  const locale = route.locale as Locale;
  const news = await getNews();
  const item = news.find((candidate) => candidate.slug === slug);
  if (!item) notFound();

  return (
    <article>
      <PageHero
        title={item.title[locale]}
        image={item.image ?? undefined}
        lead={<p>{formatDate(item.publishedAt, locale)}</p>}
      />
      <div className="wrap mt-8 max-w-3xl">
        <Card>
          <CardContent className="text-lg whitespace-pre-line">
            {item.body[locale]}
          </CardContent>
        </Card>
      </div>
    </article>
  );
}
