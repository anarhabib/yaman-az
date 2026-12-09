import { getTranslations } from 'next-intl/server';

import { PageHero } from '@/components/common/page-hero';
import { getInfoPages } from '@/features/info/info-repository';
import { buildSectionMetadata } from '@/features/seo/section-metadata';
import type { Locale } from '@/types/tour';

import { InfoList } from './info-list';

export function generateMetadata({ params }: PageProps<'/[locale]/info'>) {
  return buildSectionMetadata(params, 'info');
}

export default async function InfoPage({
  params,
}: PageProps<'/[locale]/info'>) {
  const locale = (await params).locale as Locale;
  const translate = await getTranslations('info');
  const pages = await getInfoPages();

  return (
    <>
      <PageHero title={translate('title')} image="/photos/shahdag.jpg" />
      <div className="wrap mt-8 max-w-3xl">
        <InfoList pages={pages} locale={locale} />
      </div>
    </>
  );
}
