import type { NextRequest } from 'next/server';

import { getStaff } from '@/features/admin/auth';
import { readMonth } from '@/features/partner/report';
import { csvResponse } from '@/features/partner/report-csv';
import { readAdminReport } from '@/features/partner/report-repository';

// The month's report of one partner, as a file. Only for an admin.
export async function GET(
  request: NextRequest,
  { params }: RouteContext<'/admin/partners/[id]/csv'>,
) {
  const staff = await getStaff();
  if (staff?.role !== 'admin') return new Response(null, { status: 403 });

  const month = readMonth(
    request.nextUrl.searchParams.get('month') ?? undefined,
  );
  const { id } = await params;
  const rows = await readAdminReport(id, staff.user.id, month);

  return csvResponse(rows, `yaman-partner-${month}.csv`);
}
