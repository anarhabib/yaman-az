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
import { formatDateTime } from '@/utils/format';

import { partnerText } from '../partner-text';
import { type ReportRow, sumReport } from '../report';

const text = partnerText.report;

function ReportHead() {
  return (
    <TableHeader>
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

function ReportLine({ row }: { row: ReportRow }) {
  return (
    <TableRow>
      <TableCell>{formatDateTime(row.confirmedAt)}</TableCell>
      <TableCell>{row.customerName}</TableCell>
      <TableCell className="text-right">
        {formatBonus(row.amount, 'az')}
      </TableCell>
      <TableCell className="text-right">{row.percent}%</TableCell>
      <TableCell className="text-right">
        {formatBonus(row.reimbursement, 'az')}
      </TableCell>
    </TableRow>
  );
}

function ReportTotals({ rows }: { rows: ReportRow[] }) {
  const total = sumReport(rows);

  return (
    <TableFooter>
      <TableRow>
        <TableCell colSpan={2}>
          {text.total}. {text.count.replace('{count}', String(total.count))}
        </TableCell>
        <TableCell className="text-right">
          {formatBonus(total.amount, 'az')}
        </TableCell>
        <TableCell />
        <TableCell className="text-right">
          {formatBonus(total.reimbursement, 'az')}
        </TableCell>
      </TableRow>
    </TableFooter>
  );
}

export function ReportTable({ rows }: { rows: ReportRow[] }) {
  if (rows.length === 0) {
    return <p className="text-muted-foreground">{text.empty}</p>;
  }

  return (
    <Card className="px-3 py-2">
      <Table>
        <ReportHead />
        <TableBody>
          {rows.map((row, index) => (
            <ReportLine key={index} row={row} />
          ))}
        </TableBody>
        <ReportTotals rows={rows} />
      </Table>
    </Card>
  );
}
