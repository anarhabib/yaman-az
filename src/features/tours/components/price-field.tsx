import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/ui/labelled';

export function PriceField({ value }: { value?: number }) {
  const translate = useTranslations('search');

  return (
    <Labelled label={translate('maxPrice')}>
      <input
        type="number"
        name="maxPrice"
        min="1"
        inputMode="numeric"
        defaultValue={value}
        className="field"
      />
    </Labelled>
  );
}
