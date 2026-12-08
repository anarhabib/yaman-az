import { redirect } from 'next/navigation';

import { createSessionClient } from '@/lib/supabase/server-client';

export async function getStaff() {
  const supabase = await createSessionClient();
  // getUser asks the auth server, so a forged cookie is not trusted.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)
    .maybeSingle();
  if (data?.role !== 'manager' && data?.role !== 'admin') return null;

  return { supabase, user, role: data.role };
}

// Called by every admin page and action. RLS is the final check behind it.
export async function requireStaff() {
  const staff = await getStaff();
  if (!staff) redirect('/admin/login');

  return staff;
}
