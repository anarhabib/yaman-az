import { requireAccount } from '@/features/auth/current-account';

export type BonusEntryType =
  'earn' | 'spend' | 'refund' | 'expire' | 'clawback' | 'adjust';

export type BonusEntry = {
  id: number;
  type: BonusEntryType;
  amount: number;
  reason: string | null;
  // Set on a spend that was made at a partner.
  redemptionId: string | null;
  createdAt: string;
};

export type BonusLot = { id: number; remaining: number; expiresAt: string };

export type BonusRule = {
  earnPercent: number;
  maxSpendPercent: number;
  validMonths: number;
};

export type BonusSummary = {
  balance: number;
  nextExpiry: string | null;
  lots: BonusLot[];
  history: BonusEntry[];
};

export const historySize = 50;

export type Supabase = Awaited<ReturnType<typeof requireAccount>>['supabase'];

// Staff may read every customer's bonus, so each query names the owner and
// the filter is not left to RLS.
export async function readBalance(supabase: Supabase, userId: string) {
  const { data, error } = await supabase
    .from('bonus_balances')
    .select('balance, next_expiry')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw new Error(`bonus balance: ${error.message}`);

  return { balance: data?.balance ?? 0, nextExpiry: data?.next_expiry ?? null };
}

async function readLots(supabase: Supabase, userId: string) {
  const { data, error } = await supabase
    .from('bonus_lots')
    .select('id, remaining, expires_at')
    .eq('user_id', userId)
    .eq('is_expired', false)
    .gt('remaining', 0)
    .order('expires_at')
    .order('id');
  if (error) throw new Error(`bonus lots: ${error.message}`);

  return data.map((lot) => ({
    id: lot.id,
    remaining: lot.remaining ?? 0,
    expiresAt: lot.expires_at ?? '',
  }));
}

async function readHistory(supabase: Supabase, userId: string) {
  const { data, error } = await supabase
    .from('bonus_ledger')
    .select('id, type, amount, reason, redemption_id, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .limit(historySize);
  if (error) throw new Error(`bonus history: ${error.message}`);

  return data.map((entry) => ({
    id: entry.id,
    type: entry.type as BonusEntryType,
    amount: entry.amount,
    reason: entry.reason,
    redemptionId: entry.redemption_id,
    createdAt: entry.created_at,
  }));
}

// The rule that counts now: the newest one that has begun.
export async function readCurrentRule(supabase: Supabase): Promise<BonusRule> {
  const { data, error } = await supabase
    .from('bonus_rules')
    .select('earn_percent, max_spend_percent, valid_months')
    .lte('effective_from', new Date().toISOString())
    .order('effective_from', { ascending: false })
    .order('id', { ascending: false })
    .limit(1)
    .single();
  if (error) throw new Error(`bonus rule: ${error.message}`);

  return {
    earnPercent: data.earn_percent,
    maxSpendPercent: data.max_spend_percent,
    validMonths: data.valid_months,
  };
}

// Used by the cabinet (the customer) and by the admin panel (any customer).
export async function readBonusSummary(
  supabase: Supabase,
  userId: string,
): Promise<BonusSummary> {
  const [balance, lots, history] = await Promise.all([
    readBalance(supabase, userId),
    readLots(supabase, userId),
    readHistory(supabase, userId),
  ]);

  return { ...balance, lots, history };
}

export async function getMyBonus() {
  const { supabase, user } = await requireAccount();

  return readBonusSummary(supabase, user.id);
}
