import { Card } from '@/components/ui/card';
import { useAdminText } from '@/features/admin/admin-text';
import { getAdminText } from '@/features/admin/admin-text.server';
import { Pager } from '@/features/admin/components/pager';
import { readPage } from '@/features/admin/list-page';

import { CustomerItem } from './customer-item';
import { CustomerSearch } from './customer-search';
import { loadCustomers } from './load-customers';

type CustomerListProps = Pick<
  Awaited<ReturnType<typeof loadCustomers>>,
  'customers' | 'ownId' | 'isAdmin'
>;

function CustomerList({ customers, ownId, isAdmin }: CustomerListProps) {
  const adminText = useAdminText();

  if (customers.length === 0) {
    return (
      <p className="text-muted-foreground px-5 py-3">
        {adminText.customers.empty}
      </p>
    );
  }

  return (
    <ul>
      {customers.map((customer) => (
        <CustomerItem
          key={customer.id}
          customer={customer}
          isAdmin={isAdmin}
          isSelf={customer.id === ownId}
        />
      ))}
    </ul>
  );
}

export default async function CustomersPage({
  searchParams,
}: PageProps<'/admin/customers'>) {
  const adminText = await getAdminText();
  const params = await searchParams;
  const search = typeof params.q === 'string' ? params.q.trim() : '';
  const page = readPage(params.page);
  const onlyActive = params.active === '1';
  const found = await loadCustomers({ search, onlyActive }, page);
  const query: Record<string, string> = {
    ...(search && { q: search }),
    ...(onlyActive && { active: '1' }),
  };

  return (
    <>
      <h1 className="mb-5 text-3xl">{adminText.sections.customers}</h1>
      <CustomerSearch search={search} onlyActive={onlyActive} />
      <Card className="py-2">
        <CustomerList {...found} />
      </Card>
      <Pager
        path="/admin/customers"
        query={query}
        page={page}
        hasNext={found.hasNext}
      />
    </>
  );
}
