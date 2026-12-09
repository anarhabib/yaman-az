import type { NextRequest } from 'next/server';

import { getPartner } from '@/features/partner/auth';
import { csvResponse } from '@/features/partner/report-csv';
import { fileSuffix, readPeriod } from '@/features/partner/report-period';
import { readPartnerReport } from '@/features/partner/report-repository';

// The report of the period as a file. The partner is the signed-in worker's
// own.
export async function GET(request: NextRequest) {
  const signedIn = await getPartner();
  if (!signedIn) return new Response(null, { status: 403 });

  const period = readPeriod(Object.fromEntries(request.nextUrl.searchParams));
  const rows = await readPartnerReport(signedIn.user.id, period);

  return csvResponse(rows, `yaman-report-${fileSuffix(period)}.csv`);
}
