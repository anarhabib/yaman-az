import { getLocale } from 'next-intl/server';

import { requireAccount } from '@/features/auth/current-account';
import { readRequestOrigin } from '@/lib/request-origin';
import { createServiceClient } from '@/lib/supabase/service-client';

import { readBonusSummary, readCurrentRule } from '../bonus-repository';
import { buildQrLink } from '../qr-link';
import { readPendingRedemptions } from '../redemption-repository';
import { BalanceSummary } from './balance-summary';
import { HistoryList } from './history-list';
import { LotList } from './lot-list';
import { QrCard } from './qr-card';
import { RedemptionRequests } from './redemption-requests';

// The code is made the first time it is asked for.
async function readQrToken(userId: string) {
  const { data, error } = await createServiceClient().rpc('get_customer_qr', {
    actor: userId,
  });
  if (error || !data) throw new Error(`customer qr: ${error?.message}`);

  return data;
}

export async function BonusTab() {
  const { supabase, user } = await requireAccount();
  const locale = await getLocale();
  const [bonus, rule, token, requests, origin] = await Promise.all([
    readBonusSummary(supabase, user.id),
    readCurrentRule(supabase),
    readQrToken(user.id),
    readPendingRedemptions(user.id, locale),
    readRequestOrigin(),
  ]);

  return (
    <>
      <BalanceSummary bonus={bonus} rule={rule} />
      <RedemptionRequests initial={requests} />
      <LotList lots={bonus.lots} />
      <QrCard link={buildQrLink(origin, token)} />
      <HistoryList history={bonus.history} />
    </>
  );
}
