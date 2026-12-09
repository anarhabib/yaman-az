import type { NextRequest } from 'next/server';

import { getStaff } from '@/features/admin/auth';
import { csvResponse } from '@/features/partner/report-csv';
import { fileSuffix, readPeriod } from '@/features/partner/report-period';
import { readAdminReport } from '@/features/partner/report-repository';

// The report of one partner for the period, as a file. Only for an admin.
export async function GET(
  request: NextRequest,
  { params }: RouteContext<'/admin/partners/[id]/csv'>,
) {
  const staff = await getStaff();
  if (staff?.role !== 'admin') return new Response(null, { status: 403 });

  const period = readPeriod(Object.fromEntries(request.nextUrl.searchParams));
  const { id } = await params;
  const rows = await readAdminReport(id, staff.user.id, period);

  return csvResponse(rows, `yaman-partner-${fileSuffix(period)}.csv`);
}
