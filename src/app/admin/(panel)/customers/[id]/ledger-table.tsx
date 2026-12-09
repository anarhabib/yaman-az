import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { adminText } from '@/features/admin/admin-text';
import {
  type BonusEntry,
  historySize,
} from '@/features/bonus/bonus-repository';
import { entryLabelKey } from '@/features/bonus/entry-label';
import { formatBonus } from '@/features/bonus/format-bonus';
import { formatDateTime } from '@/utils/format';

const text = adminText.bonus.customer;

function noteOf(entry: BonusEntry) {
  return entry.reason === 'expired_part_not_taken'
    ? text.expiredPartNotTaken
    : entry.reason;
}

function LedgerRow({ entry }: { entry: BonusEntry }) {
  return (
    <TableRow>
      <TableCell>{formatDateTime(entry.createdAt)}</TableCell>
      <TableCell>{text.types[entryLabelKey(entry)]}</TableCell>
      <TableCell className="text-right">
        {formatBonus(entry.amount, 'az', true)}
      </TableCell>
      <TableCell className="whitespace-normal">{noteOf(entry)}</TableCell>
    </TableRow>
  );
}

function LedgerHead() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>{text.time}</TableHead>
        <TableHead>{text.type}</TableHead>
        <TableHead className="text-right">{text.amount}</TableHead>
        <TableHead>{text.reason}</TableHead>
      </TableRow>
    </TableHeader>
  );
}

export function LedgerTable({ history }: { history: BonusEntry[] }) {
  if (history.length === 0) {
    return <p className="text-muted-foreground">{text.empty}</p>;
  }

  return (
    <>
      <Card className="px-3 py-2">
        <Table>
          <LedgerHead />
          <TableBody>
            {history.map((entry) => (
              <LedgerRow key={entry.id} entry={entry} />
            ))}
          </TableBody>
        </Table>
      </Card>
      {history.length === historySize && (
        <p className="text-muted-foreground mt-2 text-sm">
          {text.last.replace('{count}', String(historySize))}
        </p>
      )}
    </>
  );
}
