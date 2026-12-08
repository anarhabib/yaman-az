import { Mail, MapPin, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { contacts } from '@/config/contacts';

import { ContactCard } from './contact-card';

export function ContactDetails() {
  const translate = useTranslations('contact');

  return (
    <dl className="mb-6 grid gap-4 md:grid-cols-3">
      <ContactCard label={translate('phone')} icon={Phone}>
        <a href={contacts.phoneHref} className="hover:underline">
          {contacts.phoneDisplay}
        </a>
      </ContactCard>
      <ContactCard label={translate('email')} icon={Mail}>
        <a href={`mailto:${contacts.email}`} className="hover:underline">
          {contacts.email}
        </a>
      </ContactCard>
      <ContactCard label={translate('address')} icon={MapPin}>
        {translate('addressValue')}
      </ContactCard>
    </dl>
  );
}
