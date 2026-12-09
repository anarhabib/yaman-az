import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { type AdminText, useAdminText } from '@/features/admin/admin-text';
import {
  type BonusEntry,
  historySize,
} from '@/features/bonus/bonus-repository';
import { entryLabelKey } from '@/features/bonus/entry-label';
import { formatBonus } from '@/features/bonus/format-bonus';
import { usePanelLocale } from '@/features/panel/panel-locale';
import { formatDateTime } from '@/utils/format';

function noteOf(entry: BonusEntry, text: AdminText['bonus']['customer']) {
  return entry.reason === 'expired_part_not_taken'
    ? text.expiredPartNotTaken
    : entry.reason;
}

function LedgerRow({ entry }: { entry: BonusEntry }) {
  const text = useAdminText().bonus.customer;
  const locale = usePanelLocale();

  return (
    <TableRow>
      <TableCell>{formatDateTime(entry.createdAt, locale)}</TableCell>
      <TableCell>{text.types[entryLabelKey(entry)]}</TableCell>
      <TableCell className="text-right">
        {formatBonus(entry.amount, locale, true)}
      </TableCell>
      <TableCell className="whitespace-normal">{noteOf(entry, text)}</TableCell>
    </TableRow>
  );
}

function LedgerHead() {
  const text = useAdminText().bonus.customer;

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
  const text = useAdminText().bonus.customer;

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
