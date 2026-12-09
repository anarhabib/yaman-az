import { Download } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { partnerText } from '../partner-text';
import { monthTitle, type ReportRow, shiftMonth } from '../report';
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
    <div className="flex flex-wrap items-center gap-2">
      <Button asChild variant="outline">
        <Link href={`${pagePath}?month=${shiftMonth(month, -1)}`}>
          {text.previous}
        </Link>
      </Button>
      <h2 className="px-2 text-xl capitalize">{monthTitle(month)}</h2>
      <Button asChild variant="outline">
        <Link href={`${pagePath}?month=${shiftMonth(month, 1)}`}>
          {text.next}
        </Link>
      </Button>
      <Button asChild className="sm:ml-auto">
        {/* A file, not a page: no client-side navigation. */}
        <a href={`${csvPath}?month=${month}`} download>
          <Download />
          {text.csv}
        </a>
      </Button>
    </div>
  );
}

// A month with a link to the month before and after, the lines of the month
// and the file for a spreadsheet.
export function ReportView({ rows, ...bar }: ReportViewProps) {
  return (
    <section className="flex flex-col gap-4">
      <MonthBar {...bar} />
      <ReportTable rows={rows} />
    </section>
  );
}
