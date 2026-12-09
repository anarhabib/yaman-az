import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { cn } from 'cn';

import { usePartnerText } from '../partner-text';
import { periodQuery, type ReportPeriod, readPresets } from '../report-period';

type PresetsProps = { period: ReportPeriod; pagePath: string };

// Ready periods, one tap each: a worker who wants the last three months does
// not step back month by month.
export function PeriodPresets({ period, pagePath }: PresetsProps) {
  const text = usePartnerText().report.presets;

  return (
    <ul className="flex flex-wrap gap-2" aria-label={text.label}>
      {readPresets().map((preset) => {
        const isCurrent =
          preset.period.from === period.from && preset.period.to === period.to;

        return (
          <li key={preset.key}>
            <Button
              asChild
              size="sm"
              variant={isCurrent ? 'default' : 'outline'}
              className={cn(isCurrent && 'bg-ink text-white')}
            >
              <Link
                href={`${pagePath}?${periodQuery(preset.period)}`}
                scroll={false}
                aria-current={isCurrent ? 'true' : undefined}
              >
                {text[preset.key]}
              </Link>
            </Button>
          </li>
        );
      })}
    </ul>
  );
}
