import { randomUUID } from 'node:crypto';

import Link from 'next/link';

import { useAdminText } from '@/features/admin/admin-text';
import { getAdminText } from '@/features/admin/admin-text.server';
import { usePanelLocale } from '@/features/panel/panel-locale';
import { formatBonus } from '@/features/bonus/format-bonus';
import { formatDateTime } from '@/utils/format';

import { AdjustForm } from './adjust-form';
import { LedgerTable } from './ledger-table';
import {
  type CustomerBonusData,
  loadCustomerBonus,
} from './load-customer-bonus';

function BalanceFacts({ bonus }: Pick<CustomerBonusData, 'bonus'>) {
  const text = useAdminText().bonus.customer;
  const locale = usePanelLocale();

  return (
    <dl className="mb-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
      <div>
        <dt className="text-muted-foreground text-sm">{text.balance}</dt>
        <dd className="text-2xl font-semibold" data-testid="balance">
          {formatBonus(bonus.balance, locale)}
        </dd>
        {bonus.balance < 0 && <dd className="text-sm">{text.debt}</dd>}
      </div>
      {bonus.nextExpiry && (
        <div>
          <dt className="text-muted-foreground text-sm">{text.nextExpiry}</dt>
          <dd className="font-medium">
            {formatDateTime(bonus.nextExpiry, locale)}
          </dd>
        </div>
      )}
    </dl>
  );
}

export default async function CustomerBonusPage({
  params,
}: PageProps<'/admin/customers/[id]'>) {
  const adminText = await getAdminText();
  const text = adminText.bonus.customer;
  const { customer, bonus, isAdmin } = await loadCustomerBonus(
    (await params).id,
  );

  return (
    <>
      <Link href="/admin/customers" className="inline-block py-3 underline">
        {text.back}
      </Link>
      <h1 className="mb-1 text-3xl">
        {customer.full_name || adminText.customers.noName}
      </h1>
      <p className="text-muted-foreground mb-5">{customer.phone}</p>
      <BalanceFacts bonus={bonus} />
      {isAdmin && (
        <AdjustForm customerId={customer.id} firstRequestKey={randomUUID()} />
      )}
      <h2 className="mt-8 mb-3 text-xl">{text.history}</h2>
      <LedgerTable history={bonus.history} />
    </>
  );
}
