import { getAdminText } from '@/features/admin/admin-text.server';
import { requireStaff } from '@/features/admin/auth';

import { RuleForm } from './rule-form';
import { RuleTable } from './rule-table';

const historySize = 20;

export default async function BonusRulesPage() {
  const adminText = await getAdminText();
  const { supabase, role } = await requireStaff();
  if (role !== 'admin') return <p>{adminText.audit.adminOnly}</p>;

  const { data, error } = await supabase
    .from('bonus_rules')
    .select('id, earn_percent, max_spend_percent, valid_months, effective_from')
    .lte('effective_from', new Date().toISOString())
    .order('effective_from', { ascending: false })
    .order('id', { ascending: false })
    .limit(historySize);
  if (error) throw new Error(error.message);

  return (
    <>
      <h1 className="mb-3 text-3xl">{adminText.bonus.rules.title}</h1>
      <p className="text-muted-foreground mb-5">{adminText.bonus.rules.text}</p>
      {/* The newest row is the rule that counts now. */}
      <RuleForm current={data[0]} />
      <RuleTable rules={data} />
    </>
  );
}
