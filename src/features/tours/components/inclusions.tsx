import { Check, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import type { Locale, Tour } from '@/types/tour';

import { ItemList } from './item-list';

export function Inclusions({ tour }: { tour: Tour }) {
  const locale = useLocale() as Locale;
  const translate = useTranslations('tour');

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <ItemList
        heading={translate('included')}
        items={tour.included[locale]}
        icon={Check}
      />
      <ItemList
        heading={translate('excluded')}
        items={tour.excluded[locale]}
        icon={X}
      />
    </div>
  );
}
