import Link from 'next/link';

import { adminText } from '@/features/admin/admin-text';

import type { Customer } from './load-customers';
import { RoleForm } from './role-form';

type CustomerItemProps = {
  customer: Customer;
  isAdmin: boolean;
  isSelf: boolean;
};

function CustomerSummary({ customer }: { customer: Customer }) {
  const contacts = [customer.email, customer.phone].filter(Boolean);
  const orders = adminText.customers.orders.replace(
    '{count}',
    String(customer.order_count),
  );

  return (
    <div className="min-w-0">
      <p className="font-medium break-words">
        {customer.full_name || adminText.customers.noName}
      </p>
      <p className="text-muted-foreground text-sm break-all">
        {contacts.join(' · ')}
      </p>
      <Link
        href={`/admin/orders?customer=${customer.id}`}
        className="inline-block py-3 text-sm underline"
      >
        {orders}
      </Link>
    </div>
  );
}

export function CustomerItem(props: CustomerItemProps) {
  const { customer, isAdmin, isSelf } = props;

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3 first:border-t-0">
      <CustomerSummary customer={customer} />
      {isAdmin && isSelf && (
        <p className="text-muted-foreground text-sm">
          {adminText.roles.admin} · {adminText.customers.you}
        </p>
      )}
      {isAdmin && !isSelf && (
        <RoleForm
          userId={customer.id}
          role={customer.role}
          name={customer.email}
        />
      )}
    </li>
  );
}
