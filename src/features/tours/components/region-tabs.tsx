import { useTranslations } from 'next-intl';

import { type Region, regions } from '@/types/tour';

import { RegionTab } from './region-tab';

export function RegionTabs({ active }: { active?: Region }) {
  const translate = useTranslations();

  return (
    <nav aria-label={translate('search.region')} className="mb-4">
      <ul className="bg-card inline-flex flex-wrap gap-1 rounded-3xl p-1">
        <li>
          <RegionTab href="/turlar" isActive={!active}>
            {translate('search.anyRegion')}
          </RegionTab>
        </li>
        {regions.map((region) => (
          <li key={region}>
            <RegionTab
              href={`/turlar?region=${region}`}
              isActive={region === active}
            >
              {translate(`regions.${region}`)}
            </RegionTab>
          </li>
        ))}
      </ul>
    </nav>
  );
}
