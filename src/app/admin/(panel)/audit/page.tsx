import { getAdminText } from '@/features/admin/admin-text.server';
import { requireStaff } from '@/features/admin/auth';

import { AuditTable } from './audit-table';

export default async function AuditPage() {
  const adminText = await getAdminText();
  const { supabase, role } = await requireStaff();
  if (role !== 'admin') return <p>{adminText.audit.adminOnly}</p>;

  const { data, error } = await supabase
    .from('admin_audit_log')
    .select('id, created_at, actor_id, action, entity, entity_id')
    .order('id', { ascending: false })
    .limit(100);
  if (error) throw new Error(error.message);

  return (
    <>
      <h1 className="mb-5 text-3xl">{adminText.audit.title}</h1>
      <AuditTable rows={data} />
    </>
  );
}
