import { requireStaff } from '@/features/admin/auth';
import { pageRange, pageSize } from '@/features/admin/list-page';

type CustomerFilter = { search: string; onlyActive: boolean };

export async function loadCustomers(filter: CustomerFilter, page: number) {
  const { supabase, user, role } = await requireStaff();
  const { data, error } = await supabase
    .rpc('list_customers', {
      search: filter.search,
      only_active: filter.onlyActive,
    })
    .range(...pageRange(page));
  if (error) throw new Error(error.message);

  return {
    customers: data.slice(0, pageSize),
    hasNext: data.length > pageSize,
    ownId: user.id,
    isAdmin: role === 'admin',
  };
}

export type Customer = Awaited<
  ReturnType<typeof loadCustomers>
>['customers'][number];
