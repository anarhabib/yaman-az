import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import type { Region } from '@/types/tour';

const regions = ['azerbaijan', 'turkey', 'world'] as const;

const tabClass =
  'button-secondary aria-current:bg-brand-ink aria-current:text-white';

export function RegionTabs({ active }: { active?: Region }) {
  const translate = useTranslations();

  return (
    <nav aria-label={translate('search.region')} className="mb-4">
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link
            href="/turlar"
            aria-current={active ? undefined : 'page'}
            className={tabClass}
          >
            {translate('search.anyRegion')}
          </Link>
        </li>
        {regions.map((region) => (
          <li key={region}>
            <Link
              href={`/turlar?region=${region}`}
              aria-current={region === active ? 'page' : undefined}
              className={tabClass}
            >
              {translate(`regions.${region}`)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
