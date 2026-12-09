import Link from 'next/link';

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

import type { PartnerRecord } from './partner-form';

function typeLabel(type: string, text: AdminText['partners']) {
  return text.types[type as keyof typeof text.types] ?? type;
}

function PartnerRow({ partner }: { partner: PartnerRecord }) {
  const text = useAdminText().partners;

  return (
    <TableRow>
      <TableCell>
        <Link href={`/admin/partners/${partner.id}`} className="underline">
          {partner.name}
        </Link>
      </TableCell>
      <TableCell>{typeLabel(partner.type, text)}</TableCell>
      <TableCell>{partner.reimbursement_percent}%</TableCell>
      <TableCell>{partner.is_active ? text.active : text.inactive}</TableCell>
    </TableRow>
  );
}

export function PartnerTable({ partners }: { partners: PartnerRecord[] }) {
  const text = useAdminText().partners;

  if (partners.length === 0) {
    return <p className="text-muted-foreground">{text.empty}</p>;
  }

  return (
    <Card className="px-3 py-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{text.name}</TableHead>
            <TableHead>{text.type}</TableHead>
            <TableHead>{text.percent}</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {partners.map((partner) => (
            <PartnerRow key={partner.id} partner={partner} />
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
