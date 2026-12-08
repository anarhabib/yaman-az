import { getTranslations } from 'next-intl/server';

import { AccountPage } from '@/features/auth/components/account-page';
import { AccountTabs } from '@/features/auth/components/account-tabs';
import { MyOrders } from '@/features/orders/components/my-orders';

import { DetailsTab } from './details-tab';

export default async function CabinetPage({
  searchParams,
}: PageProps<'/[locale]/account'>) {
  const { tab } = await searchParams;
  const translate = await getTranslations('account');
  const orders = await getTranslations('orders');
  const tabs = [
    {
      value: 'details',
      label: translate('tabs.details'),
      content: <DetailsTab />,
    },
    { value: 'orders', label: orders('title'), content: <MyOrders /> },
  ];

  return (
    <AccountPage title={translate('titles.cabinet')}>
      <AccountTabs
        tabs={tabs}
        initial={tab === 'orders' ? 'orders' : 'details'}
      />
    </AccountPage>
  );
}
