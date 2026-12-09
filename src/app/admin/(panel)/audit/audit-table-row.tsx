import { useAdminText } from '@/features/admin/admin-text';
import { TableCell, TableRow } from '@/components/ui/table';
import { usePanelLocale } from '@/features/panel/panel-locale';
import { formatDateTime } from '@/utils/format';

export type AuditRow = {
  id: number;
  created_at: string;
  actor_id: string | null;
  action: string;
  entity: string;
  entity_id: string | null;
};

export function AuditTableRow({ row }: { row: AuditRow }) {
  const adminText = useAdminText();
  const locale = usePanelLocale();

  return (
    <TableRow>
      <TableCell>{formatDateTime(row.created_at, locale)}</TableCell>
      <TableCell>
        {row.actor_id?.slice(0, 8) ?? adminText.audit.system}
      </TableCell>
      <TableCell>{row.action}</TableCell>
      <TableCell>{row.entity}</TableCell>
    </TableRow>
  );
}
