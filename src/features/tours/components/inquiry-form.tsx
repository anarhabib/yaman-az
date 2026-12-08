'use client';

import { useTranslations } from 'next-intl';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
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
    // Stays below the fixed navbar while the page scrolls.
    <Card className="lg:sticky lg:top-(--header-clearance)">
      <CardContent>
        <form onSubmit={openWhatsapp} className="flex flex-col gap-4">
          <h2 className="text-2xl">{translate('title')}</h2>
          <InquiryFields dates={dates} />
          <Button type="submit" size="lg">
            {translate('submit')}
          </Button>
          <p className="text-muted-foreground text-sm">{translate('note')}</p>
        </form>
      </CardContent>
    </Card>
  );
}
