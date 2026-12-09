import { useAdminText } from '@/features/admin/admin-text';
import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { type AuditRow, AuditTableRow } from './audit-table-row';

export function AuditTable({ rows }: { rows: AuditRow[] }) {
  const adminText = useAdminText();

  return (
    <Card className="px-3 py-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{adminText.audit.time}</TableHead>
            <TableHead>{adminText.audit.actor}</TableHead>
            <TableHead>{adminText.audit.action}</TableHead>
            <TableHead>{adminText.audit.table}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <AuditTableRow key={row.id} row={row} />
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
