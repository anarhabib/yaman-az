'use client';

import { useTranslations } from 'next-intl';
import type { MouseEvent } from 'react';

import { Button } from '@/components/ui/button';
import { buildWhatsappLink } from '@/utils/whatsapp-link';

// Writes to us with what is in the form; it does not place an order.
export function WhatsappButton({ tourTitle }: { tourTitle: string }) {
  const translate = useTranslations('form');

  function openWhatsapp(event: MouseEvent<HTMLButtonElement>) {
    const fields = event.currentTarget.form?.elements;
    if (!fields) return;

    const name = fields.namedItem('contactName') as HTMLInputElement;
    const persons = fields.namedItem('persons') as HTMLInputElement;
    const date = fields.namedItem('departureId') as HTMLSelectElement;
    if (!name.reportValidity() || !persons.reportValidity()) return;

    const message = translate('message', {
      tour: tourTitle,
      name: name.value,
      date: date.selectedOptions[0]?.text ?? '',
      persons: persons.value,
    });
    window.open(buildWhatsappLink(message), '_blank', 'noopener');
  }

  return (
    <Button type="button" variant="outline" size="lg" onClick={openWhatsapp}>
      {translate('whatsapp')}
    </Button>
  );
}
