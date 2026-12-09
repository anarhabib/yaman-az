import { getTranslations } from 'next-intl/server';

import { AccountPage } from '@/features/auth/components/account-page';
import { AccountTabs } from '@/features/auth/components/account-tabs';
import { BonusTab } from '@/features/bonus/components/bonus-tab';
import { MyOrders } from '@/features/orders/components/my-orders';

import { DetailsTab } from './details-tab';

const tabNames = ['details', 'orders', 'bonus'];

function readTab(tab: string | string[] | undefined) {
  return typeof tab === 'string' && tabNames.includes(tab) ? tab : 'details';
}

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
    { value: 'bonus', label: translate('tabs.bonus'), content: <BonusTab /> },
  ];

  return (
    <AccountPage title={translate('titles.cabinet')}>
      <AccountTabs tabs={tabs} initial={readTab(tab)} />
    </AccountPage>
  );
}
