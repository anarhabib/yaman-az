import 'server-only';

import { createServiceClient } from '@/lib/supabase/service-client';

import { toReportRows } from './report';
import type { ReportPeriod } from './report-period';

// The worker's own partner, whatever the page asks for.
export async function readPartnerReport(userId: string, period: ReportPeriod) {
  const { data, error } = await createServiceClient().rpc('partner_report', {
    actor: userId,
    from_day: period.from,
    to_day: period.to,
  });
  if (error) throw new Error(`partner report: ${error.message}`);

  return toReportRows(data);
}

// Any partner, for an admin.
export async function readAdminReport(
  partnerId: string,
  adminId: string,
  period: ReportPeriod,
) {
  const { data, error } = await createServiceClient().rpc(
    'admin_partner_report',
    {
      target: partnerId,
      actor: adminId,
      from_day: period.from,
      to_day: period.to,
    },
  );
  if (error) throw new Error(`admin partner report: ${error.message}`);

  return toReportRows(data);
}
