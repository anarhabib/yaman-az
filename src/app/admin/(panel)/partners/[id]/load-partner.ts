import { notFound } from 'next/navigation';

import { requireStaff } from '@/features/admin/auth';

// An admin reads one partner and its workers. A malformed id is not found.
export async function loadPartner(id: string) {
  const { supabase, user, role } = await requireStaff();
  if (role !== 'admin') return null;

  const { data: partner, error } = await supabase
    .from('partners')
    .select('id, name, type, reimbursement_percent, is_active')
    .eq('id', id)
    .maybeSingle();
  if (error && error.code !== '22P02') throw new Error(error.message);
  if (!partner) notFound();

  const workers = await supabase.rpc('list_partner_members', {
    target: partner.id,
  });
  if (workers.error) throw new Error(workers.error.message);

  return { partner, workers: workers.data, adminId: user.id };
}
