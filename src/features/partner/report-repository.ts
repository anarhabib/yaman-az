import 'server-only';

import { createServiceClient } from '@/lib/supabase/service-client';

import { monthStart, toReportRows } from './report';

// The worker's own partner, whatever the page asks for.
export async function readPartnerReport(userId: string, month: string) {
  const { data, error } = await createServiceClient().rpc('partner_report', {
    actor: userId,
    month_start: monthStart(month),
  });
  if (error) throw new Error(`partner report: ${error.message}`);

  return toReportRows(data);
}

// Any partner, for an admin.
export async function readAdminReport(
  partnerId: string,
  adminId: string,
  month: string,
) {
  const { data, error } = await createServiceClient().rpc(
    'admin_partner_report',
    { target: partnerId, actor: adminId, month_start: monthStart(month) },
  );
  if (error) throw new Error(`admin partner report: ${error.message}`);

  return toReportRows(data);
}
