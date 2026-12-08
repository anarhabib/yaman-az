import { adminText } from '@/features/admin/admin-text';
import { TableCell, TableRow } from '@/components/ui/table';

export type AuditRow = {
  id: number;
  created_at: string;
  actor_id: string | null;
  action: string;
  entity: string;
  entity_id: string | null;
};

const timeFormat = new Intl.DateTimeFormat('az', {
  timeZone: 'Asia/Baku',
  dateStyle: 'short',
  timeStyle: 'medium',
});

export function AuditTableRow({ row }: { row: AuditRow }) {
  return (
    <TableRow>
      <TableCell>{timeFormat.format(new Date(row.created_at))}</TableCell>
      <TableCell>
        {row.actor_id?.slice(0, 8) ?? adminText.audit.system}
      </TableCell>
      <TableCell>{row.action}</TableCell>
      <TableCell>{row.entity}</TableCell>
    </TableRow>
  );
}
