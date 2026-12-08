import { useLocale, useTranslations } from 'next-intl';

import type { Locale, Tour } from '@/types/tour';

function ItemList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <section>
      <h2 className="mb-3 text-2xl">{heading}</h2>
      <ul className="marker:text-brand list-disc pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function Inclusions({ tour }: { tour: Tour }) {
  const locale = useLocale() as Locale;
  const translate = useTranslations('tour');

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <ItemList heading={translate('included')} items={tour.included[locale]} />
      <ItemList heading={translate('excluded')} items={tour.excluded[locale]} />
    </div>
  );
}
