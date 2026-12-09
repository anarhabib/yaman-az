import { Download } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { partnerText } from '../partner-text';
import { currentMonth, type ReportRow } from '../report';
import { MonthSwitcher } from './month-switcher';
import { ReportTable } from './report-table';

const text = partnerText.report;

type ReportViewProps = {
  rows: ReportRow[];
  month: string;
  // The page itself, and the file of the same month: both take ?month=.
  pagePath: string;
  csvPath: string;
};

type MonthBarProps = Omit<ReportViewProps, 'rows'>;

function MonthBar({ month, pagePath, csvPath }: MonthBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <MonthSwitcher month={month} pagePath={pagePath} />
      {month !== currentMonth() && (
        <Button asChild variant="ghost">
          <Link href={pagePath} scroll={false}>
            {text.thisMonth}
          </Link>
        </Button>
      )}
      <Button asChild variant="outline" className="ml-auto">
        {/* A file, not a page: no client-side navigation. */}
        <a href={`${csvPath}?month=${month}`} download>
          <Download />
          {text.csv}
        </a>
      </Button>
    </div>
  );
}

// A month with an arrow to the month before and after, the lines of the month
// and the file for a spreadsheet.
export function ReportView({ rows, ...bar }: ReportViewProps) {
  return (
    <section className="flex flex-col gap-4">
      <MonthBar {...bar} />
      <ReportTable rows={rows} />
    </section>
  );
}
