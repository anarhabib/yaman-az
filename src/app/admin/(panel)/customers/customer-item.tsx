import Link from 'next/link';

import { useAdminText } from '@/features/admin/admin-text';

import { ActiveForm } from './active-form';
import type { Customer } from './load-customers';
import { RoleForm } from './role-form';

type CustomerItemProps = {
  customer: Customer;
  isAdmin: boolean;
  isSelf: boolean;
};

function CustomerLinks({ customer }: { customer: Customer }) {
  const adminText = useAdminText();
  const orders = adminText.customers.orders.replace(
    '{count}',
    String(customer.order_count),
  );

  return (
    <div className="flex gap-4 text-sm">
      <Link
        href={`/admin/orders?customer=${customer.id}`}
        className="inline-block py-3 underline"
      >
        {orders}
      </Link>
      <Link
        href={`/admin/customers/${customer.id}`}
        className="inline-block py-3 underline"
      >
        {adminText.customers.bonus}
      </Link>
    </div>
  );
}

function CustomerSummary({ customer }: { customer: Customer }) {
  const adminText = useAdminText();
  const contacts = [customer.email, customer.phone].filter(Boolean);

  return (
    <div className="min-w-0">
      <p className="font-medium break-words">
        {customer.full_name || adminText.customers.noName}
        {!customer.is_active && (
          <span className="bg-muted ml-2 rounded px-2 py-0.5 text-xs">
            {adminText.customers.inactive}
          </span>
        )}
      </p>
      <p className="text-muted-foreground text-sm break-all">
        {contacts.join(' · ')}
      </p>
      <CustomerLinks customer={customer} />
    </div>
  );
}

export function CustomerItem(props: CustomerItemProps) {
  const adminText = useAdminText();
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
        <div className="flex flex-wrap items-center gap-2">
          <RoleForm
            userId={customer.id}
            role={customer.role}
            name={customer.email}
          />
          <ActiveForm
            userId={customer.id}
            isActive={customer.is_active}
            name={customer.email}
          />
        </div>
      )}
    </li>
  );
}
