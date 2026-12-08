import { useTranslations } from 'next-intl';

import { contacts } from '@/config/contacts';

export function ContactDetails() {
  const translate = useTranslations('contact');

  return (
    <dl className="mb-6 grid gap-1">
      <dt className="font-semibold">{translate('phone')}</dt>
      <dd>
        <a href={contacts.phoneHref} className="text-link">
          {contacts.phoneDisplay}
        </a>
      </dd>
      <dt className="font-semibold">{translate('email')}</dt>
      <dd>
        <a href={`mailto:${contacts.email}`} className="text-link">
          {contacts.email}
        </a>
      </dd>
      <dt className="font-semibold">{translate('address')}</dt>
      <dd>{translate('addressValue')}</dd>
    </dl>
  );
}
