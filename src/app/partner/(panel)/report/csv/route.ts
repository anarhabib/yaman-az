import type { NextRequest } from 'next/server';

import { getPartner } from '@/features/partner/auth';
import { readMonth } from '@/features/partner/report';
import { csvResponse } from '@/features/partner/report-csv';
import { readPartnerReport } from '@/features/partner/report-repository';

// The month's report as a file. The partner is the signed-in worker's own.
export async function GET(request: NextRequest) {
  const signedIn = await getPartner();
  if (!signedIn) return new Response(null, { status: 403 });

  const month = readMonth(
    request.nextUrl.searchParams.get('month') ?? undefined,
  );
  const rows = await readPartnerReport(signedIn.user.id, month);

  return csvResponse(rows, `yaman-report-${month}.csv`);
}
