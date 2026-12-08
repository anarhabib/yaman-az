import { getTranslations } from 'next-intl/server';

import { buildWhatsappLink } from '@/utils/whatsapp-link';

import { ContactDetails } from './contact-details';

export default async function ContactPage() {
  const translate = await getTranslations('contact');

  return (
    <div className="wrap max-w-3xl pt-8">
      <h1 className="mb-5 text-4xl">{translate('title')}</h1>
      <ContactDetails />
      <a
        href={buildWhatsappLink(translate('greeting'))}
        className="button-primary"
      >
        {translate('whatsapp')}
      </a>
    </div>
  );
}
