import { getTranslations } from 'next-intl/server';

import { getInfoPages } from '@/features/info/info-repository';
import type { Locale } from '@/types/tour';

export default async function InfoPage({
  params,
}: PageProps<'/[locale]/info'>) {
  const locale = (await params).locale as Locale;
  const translate = await getTranslations('info');
  const pages = await getInfoPages();

  return (
    <div className="wrap max-w-3xl pt-8">
      <h1 className="mb-5 text-4xl">{translate('title')}</h1>
      {pages.map((page) => (
        <details key={page.slug} className="border-line border-b">
          <summary className="min-h-14 cursor-pointer content-center font-semibold">
            {page.title[locale]}
          </summary>
          <p className="text-muted pb-4 whitespace-pre-line">
            {page.body[locale]}
          </p>
        </details>
      ))}
    </div>
  );
}
