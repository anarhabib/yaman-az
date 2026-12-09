import { getTranslations } from 'next-intl/server';

import { PageHero } from '@/components/common/page-hero';
import { Button } from '@/components/ui/button';
import { buildSectionMetadata } from '@/features/seo/section-metadata';
import { buildWhatsappLink } from '@/utils/whatsapp-link';

import { ContactDetails } from './contact-details';

export function generateMetadata({ params }: PageProps<'/[locale]/contact'>) {
  return buildSectionMetadata(params, 'contact');
}

export default async function ContactPage() {
  const translate = await getTranslations('contact');

  return (
    <>
      <PageHero title={translate('title')} image="/photos/baku.jpg" />
      <div className="wrap mt-8">
        <ContactDetails />
        <Button asChild size="lg">
          <a href={buildWhatsappLink(translate('greeting'))}>
            {translate('whatsapp')}
          </a>
        </Button>
      </div>
    </>
  );
}
