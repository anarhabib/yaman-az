import { requireAccount } from '@/features/auth/current-account';
import { createServiceClient } from '@/lib/supabase/service-client';

import { readBonusSummary, readCurrentRule } from '../bonus-repository';
import { BalanceSummary } from './balance-summary';
import { HistoryList } from './history-list';
import { LotList } from './lot-list';
import { QrCard } from './qr-card';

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
  const [bonus, rule, token] = await Promise.all([
    readBonusSummary(supabase, user.id),
    readCurrentRule(supabase),
    readQrToken(user.id),
  ]);

  return (
    <>
      <BalanceSummary bonus={bonus} rule={rule} />
      <LotList lots={bonus.lots} />
      <QrCard token={token} />
      <HistoryList history={bonus.history} />
    </>
  );
}
