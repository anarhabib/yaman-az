import { Download } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { usePanelLocale } from '@/features/panel/panel-locale';

import { usePartnerText } from '../partner-text';
import type { ReportRow } from '../report';
import {
  periodQuery,
  periodTitle,
  type ReportPeriod,
  wholeMonth,
} from '../report-period';
import { MonthSwitcher, PeriodCapsule } from './month-switcher';
import { PeriodForm } from './period-form';
import { PeriodPresets } from './period-presets';
import { ReportTable } from './report-table';

type ReportViewProps = {
  rows: ReportRow[];
  period: ReportPeriod;
  // The page itself, and the file of the same period: both take ?from=&to=.
  pagePath: string;
  csvPath: string;
};

type BarProps = Omit<ReportViewProps, 'rows'>;

// The arrows step through months, so they show only when the period is one
// month. Any other period is shown with its two days.
function PeriodTitle({ period, pagePath }: Omit<BarProps, 'csvPath'>) {
  const month = wholeMonth(period);
  const locale = usePanelLocale();

  return month ? (
    <MonthSwitcher month={month} pagePath={pagePath} />
  ) : (
    <PeriodCapsule title={periodTitle(period, locale)} />
  );
}

function PeriodBar({ period, pagePath, csvPath }: BarProps) {
  const text = usePartnerText().report;

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
      <PeriodTitle period={period} pagePath={pagePath} />
      <Button asChild variant="outline" className="ml-auto">
        {/* A file, not a page: no client-side navigation. */}
        <a href={`${csvPath}?${periodQuery(period)}`} download>
          <Download />
          {text.csv}
        </a>
      </Button>
    </div>
  );
}

// A period with its ready choices and two days to pick, the lines of the
// period and the file for a spreadsheet.
export function ReportView({ rows, ...bar }: ReportViewProps) {
  return (
    <section className="flex flex-col gap-4">
      <PeriodBar {...bar} />
      <PeriodPresets period={bar.period} pagePath={bar.pagePath} />
      <PeriodForm period={bar.period} pagePath={bar.pagePath} />
      <ReportTable rows={rows} />
    </section>
  );
}
