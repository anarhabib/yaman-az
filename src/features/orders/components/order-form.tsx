'use client';

import { useTranslations } from 'next-intl';

import { Card, CardContent } from '@/components/ui/card';

import type { OrderDefaults } from '../order-defaults';
import { ContactFields } from './contact-fields';
import { HoneypotField } from './honeypot-field';
import { OrderMessages } from './order-messages';
import { SubmitButton } from './submit-button';
import { type DepartureOption, TripFields } from './trip-fields';
import { useOrderSubmit } from './use-order-submit';
import { WhatsappButton } from './whatsapp-button';

type OrderFormProps = {
  tourTitle: string;
  departures: DepartureOption[];
  defaults: OrderDefaults;
};

export function OrderForm(props: OrderFormProps) {
  const translate = useTranslations('form');
  const { state, isPending, formRef, formProps } = useOrderSubmit();

  return (
    // Stays below the navbar while scrolling, if the screen is tall enough.
    <Card className="lg:top-(--header-clearance) lg:[@media(min-height:52rem)]:sticky">
      <CardContent>
        <form ref={formRef} {...formProps} className="flex flex-col gap-4">
          <h2 className="text-2xl">{translate('title')}</h2>
          <ContactFields defaults={props.defaults} />
          <TripFields departures={props.departures} />
          <HoneypotField />
          <OrderMessages errors={state.errors} />
          <SubmitButton isPending={isPending} />
          <WhatsappButton tourTitle={props.tourTitle} />
          <p className="text-muted-foreground text-sm">{translate('note')}</p>
        </form>
      </CardContent>
    </Card>
  );
}
