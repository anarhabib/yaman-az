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
  return (
    <Card className="px-3 py-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Vaxt</TableHead>
            <TableHead>Kim</TableHead>
            <TableHead>Əməliyyat</TableHead>
            <TableHead>Cədvəl</TableHead>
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
