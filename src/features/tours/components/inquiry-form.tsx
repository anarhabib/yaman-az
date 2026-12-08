'use client';

import { useTranslations } from 'next-intl';
import type { FormEvent } from 'react';

import { buildWhatsappLink } from '@/utils/whatsapp-link';

import { InquiryFields } from './inquiry-fields';

type InquiryFormProps = { tourTitle: string; dates: string[] };

export function InquiryForm({ tourTitle, dates }: InquiryFormProps) {
  const translate = useTranslations('form');

  function openWhatsapp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = translate('message', {
      tour: tourTitle,
      name: String(data.get('name')),
      date: String(data.get('date')),
      persons: String(data.get('persons')),
    });

    window.open(buildWhatsappLink(message), '_blank', 'noopener');
  }

  return (
    <form
      onSubmit={openWhatsapp}
      className="border-line bg-surface flex flex-col gap-4 rounded-xl border p-4"
    >
      <h2 className="text-2xl">{translate('title')}</h2>
      <InquiryFields dates={dates} />
      <button type="submit" className="button-primary">
        {translate('submit')}
      </button>
      <p className="text-muted text-base">{translate('note')}</p>
    </form>
  );
}
