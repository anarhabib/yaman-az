'use client';

import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/ui/labelled';

export function PersonsField() {
  const translate = useTranslations('form');

  return (
    <Labelled label={translate('persons')}>
      <input
        name="persons"
        type="number"
        min="1"
        max="30"
        defaultValue="2"
        required
        className="field"
      />
    </Labelled>
  );
}
