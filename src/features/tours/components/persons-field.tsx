'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import { Input } from '@/components/ui/input';

export function PersonsField() {
  const translate = useTranslations('form');

  return (
    <Labelled label={translate('persons')}>
      <Input
        name="persons"
        type="number"
        min="1"
        max="30"
        defaultValue="2"
        required
      />
    </Labelled>
  );
}
