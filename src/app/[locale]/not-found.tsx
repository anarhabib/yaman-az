import { useTranslations } from 'next-intl';

import { ArrowLink } from '@/components/common/arrow-link';
import { PageHero } from '@/components/common/page-hero';

export default function NotFound() {
  const translate = useTranslations();

  return (
    <PageHero
      title={translate('notFound.title')}
      image="/photos/balaken.jpg"
      lead={<p>{translate('notFound.text')}</p>}
    >
      <ArrowLink href="/turlar">{translate('nav.tours')}</ArrowLink>
    </PageHero>
  );
}
