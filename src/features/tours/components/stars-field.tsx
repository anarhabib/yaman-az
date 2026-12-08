import { useTranslations } from 'next-intl';

import { Labelled } from '@/components/ui/labelled';

export function StarsField({ value }: { value?: number }) {
  const translate = useTranslations('search');

  return (
    <Labelled label={translate('stars')}>
      <select name="stars" defaultValue={value} className="field">
        <option value="">{translate('anyStars')}</option>
        {[3, 4, 5].map((stars) => (
          <option key={stars} value={stars}>
            {stars}★
          </option>
        ))}
      </select>
    </Labelled>
  );
}
