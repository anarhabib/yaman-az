type AuditRow = {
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

export function AuditTable({ rows }: { rows: AuditRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-base [&_td]:p-2 [&_th]:p-2">
        <thead>
          <tr>
            <th>Vaxt</th>
            <th>Kim</th>
            <th>Əməliyyat</th>
            <th>Cədvəl</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-line border-t">
              <td>{timeFormat.format(new Date(row.created_at))}</td>
              <td>{row.actor_id?.slice(0, 8) ?? 'sistem'}</td>
              <td>{row.action}</td>
              <td>{row.entity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
