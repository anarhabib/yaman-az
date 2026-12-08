'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import { Input } from '@/components/ui/input';

export function EmailField() {
  const translate = useTranslations('account.fields');

  return (
    <Labelled label={translate('email')}>
      <Input
        type="email"
        name="email"
        required
        autoComplete="username"
        spellCheck={false}
      />
    </Labelled>
  );
}
