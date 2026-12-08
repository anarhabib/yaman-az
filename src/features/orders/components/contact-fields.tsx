'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import { Input } from '@/components/ui/input';
import { nameLength } from '@/features/auth/account-form';

import type { OrderDefaults } from '../order-defaults';
import { emailMaxLength } from '../order-request';
import { PhoneField } from './phone-field';

export function ContactFields({ defaults }: { defaults: OrderDefaults }) {
  const translate = useTranslations('form');

  return (
    <>
      <Labelled label={translate('name')}>
        <Input
          name="contactName"
          required
          autoComplete="name"
          minLength={nameLength.min}
          maxLength={nameLength.max}
          defaultValue={defaults.contactName}
        />
      </Labelled>
      <PhoneField defaultValue={defaults.phone} />
      <Labelled label={translate('email')}>
        <Input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={emailMaxLength}
          defaultValue={defaults.email}
        />
      </Labelled>
      <p className="text-muted-foreground -mt-2 text-sm">
        {translate('contactHint')}
      </p>
    </>
  );
}
