import Link from 'next/link';

import { Card } from '@/components/ui/card';
import { Table, TableBody } from '@/components/ui/table';
import { useAdminText } from '@/features/admin/admin-text';
import { getAdminText } from '@/features/admin/admin-text.server';
import { Pager } from '@/features/admin/components/pager';
import { readPage } from '@/features/admin/list-page';
import { isOrderStatus } from '@/features/admin/order-status';

import { type ListedOrder, loadOrders } from './load-orders';
import { OrderRow } from './order-row';
import { StatusFilter } from './status-filter';

function OrderList({ orders }: { orders: ListedOrder[] }) {
  const adminText = useAdminText();

  if (orders.length === 0) {
    return (
      <p className="text-muted-foreground px-5 py-3">
        {adminText.orders.empty}
      </p>
    );
  }

  return (
    <Table className="text-base">
      <TableBody>
        {orders.map((order) => (
          <OrderRow key={order.id} order={order} />
        ))}
      </TableBody>
    </Table>
  );
}

function CustomerNotice() {
  const adminText = useAdminText();

  return (
    <p className="mb-4">
      {adminText.orders.oneCustomer}{' '}
      <Link href="/admin/orders" className="font-medium underline">
        {adminText.orders.showAll}
      </Link>
    </p>
  );
}

export default async function AdminOrdersPage({
  searchParams,
}: PageProps<'/admin/orders'>) {
  const adminText = await getAdminText();
  const params = await searchParams;
  const status = isOrderStatus(params.status) ? params.status : undefined;
  const customerId =
    typeof params.customer === 'string' ? params.customer : undefined;
  const page = readPage(params.page);
  const { orders, hasNext } = await loadOrders({ status, customerId, page });
  const query = {
    ...(status && { status }),
    ...(customerId && { customer: customerId }),
  };

  return (
    <>
      <h1 className="mb-5 text-3xl">{adminText.sections.orders}</h1>
      {customerId ? <CustomerNotice /> : <StatusFilter current={status} />}
      <Card className="py-2">
        <OrderList orders={orders} />
      </Card>
      <Pager path="/admin/orders" query={query} page={page} hasNext={hasNext} />
    </>
  );
}
