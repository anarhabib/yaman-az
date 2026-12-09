import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { formatBonus } from '@/features/bonus/format-bonus';
import { usePanelLocale } from '@/features/panel/panel-locale';
import { formatDateTime } from '@/utils/format';

import { usePartnerText } from '../partner-text';
import { type ReportRow, sumReport } from '../report';

// On a phone the table becomes a list of cards: every row is one card, and a
// cell that has a label (data-label) shows it above its value, so the
// columns do not need to scroll sideways. The page holds one set of rows
// either way. From the "md" width on it is the plain table.
const cardCell = 'max-md:p-0 max-md:whitespace-normal';
const labelled =
  'max-md:text-left max-md:before:mb-0.5 max-md:before:block max-md:before:text-xs max-md:before:font-normal max-md:before:text-muted-foreground max-md:before:content-[attr(data-label)]';
const cardRow = 'max-md:grid max-md:gap-x-3 max-md:gap-y-2 max-md:p-3';

function ReportHead() {
  const text = usePartnerText().report;

  return (
    <TableHeader className="max-md:sr-only">
      <TableRow>
        <TableHead>{text.time}</TableHead>
        <TableHead>{text.customer}</TableHead>
        <TableHead className="text-right">{text.amount}</TableHead>
        <TableHead className="text-right">{text.percent}</TableHead>
        <TableHead className="text-right">{text.reimbursement}</TableHead>
      </TableRow>
    </TableHeader>
  );
}

// Time on the right of the first line of the card, the name on the left.
const timeCell = `${cardCell} text-muted-foreground max-md:col-start-3 max-md:row-start-1 max-md:text-right max-md:text-xs md:text-foreground`;
const nameCell = `${cardCell} max-md:col-span-2 max-md:row-start-1 max-md:text-base max-md:font-medium`;
const valueCell = `${cardCell} ${labelled} text-right`;

function ReportLine({ row }: { row: ReportRow }) {
  const text = usePartnerText().report;
  const locale = usePanelLocale();

  return (
    <TableRow className={`${cardRow} max-md:grid-cols-[1fr_1fr_auto]`}>
      <TableCell className={timeCell}>
        {formatDateTime(row.confirmedAt, locale)}
      </TableCell>
      <TableCell className={nameCell}>{row.customerName}</TableCell>
      <TableCell data-label={text.amount} className={valueCell}>
        {formatBonus(row.amount, locale)}
      </TableCell>
      <TableCell data-label={text.percent} className={valueCell}>
        {row.percent}%
      </TableCell>
      <TableCell
        data-label={text.reimbursement}
        className={`${valueCell} max-md:font-semibold`}
      >
        {formatBonus(row.reimbursement, locale)}
      </TableCell>
    </TableRow>
  );
}

function ReportTotals({ rows }: { rows: ReportRow[] }) {
  const text = usePartnerText().report;
  const locale = usePanelLocale();
  const total = sumReport(rows);

  return (
    <TableFooter className="max-md:mt-1 max-md:block max-md:rounded-2xl">
      <TableRow className={`${cardRow} max-md:grid-cols-2`}>
        <TableCell colSpan={2} className={`${cardCell} max-md:col-span-2`}>
          {text.total}. {text.count.replace('{count}', String(total.count))}
        </TableCell>
        <TableCell data-label={text.amount} className={valueCell}>
          {formatBonus(total.amount, locale)}
        </TableCell>
        <TableCell className="max-md:hidden" />
        <TableCell data-label={text.reimbursement} className={valueCell}>
          {formatBonus(total.reimbursement, locale)}
        </TableCell>
      </TableRow>
    </TableFooter>
  );
}

export function ReportTable({ rows }: { rows: ReportRow[] }) {
  const text = usePartnerText().report;

  if (rows.length === 0) {
    return <p className="text-muted-foreground">{text.empty}</p>;
  }

  return (
    <Card className="px-3 py-2">
      <Table className="max-md:block">
        <ReportHead />
        <TableBody className="max-md:block">
          {rows.map((row, index) => (
            <ReportLine key={index} row={row} />
          ))}
        </TableBody>
        <ReportTotals rows={rows} />
      </Table>
    </Card>
  );
}
