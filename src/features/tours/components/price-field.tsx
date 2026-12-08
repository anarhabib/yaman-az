import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/common/labelled';
import { Input } from '@/components/ui/input';

export function PriceField({ value }: { value?: number }) {
  const translate = useTranslations('search');

  return (
    <Labelled label={translate('maxPrice')}>
      <Input
        type="number"
        name="maxPrice"
        min="1"
        inputMode="numeric"
        defaultValue={value}
      />
    </Labelled>
  );
}
