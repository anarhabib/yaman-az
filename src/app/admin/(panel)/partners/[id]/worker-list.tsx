import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAdminText } from '@/features/admin/admin-text';

import { RemoveWorkerButton } from './remove-worker-button';

export type Worker = {
  user_id: string;
  full_name: string;
  email: string;
  phone: string | null;
};

function WorkerRow({
  partnerId,
  worker,
}: {
  partnerId: string;
  worker: Worker;
}) {
  const text = useAdminText().partners.workers;

  return (
    <TableRow>
      <TableCell>{worker.full_name || text.noName}</TableCell>
      <TableCell>{worker.email}</TableCell>
      <TableCell>{worker.phone}</TableCell>
      <TableCell>
        <RemoveWorkerButton
          partnerId={partnerId}
          workerId={worker.user_id}
          email={worker.email}
        />
      </TableCell>
    </TableRow>
  );
}

type WorkerListProps = { partnerId: string; workers: Worker[] };

export function WorkerList({ partnerId, workers }: WorkerListProps) {
  const text = useAdminText().partners.workers;

  if (workers.length === 0) {
    return <p className="text-muted-foreground">{text.empty}</p>;
  }

  return (
    <Card className="px-3 py-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{text.fullName}</TableHead>
            <TableHead>{text.email}</TableHead>
            <TableHead>{text.phone}</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {workers.map((worker) => (
            <WorkerRow
              key={worker.user_id}
              partnerId={partnerId}
              worker={worker}
            />
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
