import { Card, CardContent } from '@/components/ui/card';
import { getAdminText } from '@/features/admin/admin-text.server';
import { requireStaff } from '@/features/admin/auth';

import { PartnerForm } from './partner-form';
import { PartnerTable } from './partner-table';

export default async function PartnersPage() {
  const text = (await getAdminText()).partners;
  const { supabase, role } = await requireStaff();
  if (role !== 'admin') return <p>{text.adminOnly}</p>;

  const { data, error } = await supabase
    .from('partners')
    .select('id, name, type, reimbursement_percent, is_active')
    .order('name');
  if (error) throw new Error(error.message);

  return (
    <>
      <h1 className="mb-3 text-3xl">{text.title}</h1>
      <p className="text-muted-foreground mb-5">{text.text}</p>
      <Card className="mb-6">
        <CardContent className="flex flex-col gap-4">
          <h2 className="text-xl">{text.newTitle}</h2>
          <PartnerForm />
        </CardContent>
      </Card>
      <PartnerTable partners={data} />
    </>
  );
}
