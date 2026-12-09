import createIntlMiddleware from 'next-intl/middleware';
import { type NextRequest, NextResponse } from 'next/server';

import { routing } from './i18n/routing';
import { refreshSession } from './lib/supabase/refresh-session';

const handleLocale = createIntlMiddleware(routing);

// Pages cannot read the address they were opened with, and a worker who is
// not signed in must come back to it (the QR code link) after signing in.
function passPanelAddress(request: NextRequest) {
  const headers = new Headers(request.headers);
  const { pathname, search } = request.nextUrl;
  headers.set('x-panel-address', pathname + search);

  return NextResponse.next({ request: { headers } });
}

// The admin and partner panels have one language, so they skip the locale
// routing.
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPanel = ['/admin', '/partner'].some(
    (panel) => pathname === panel || pathname.startsWith(`${panel}/`),
  );

  return refreshSession(request, (current) =>
    isPanel ? passPanelAddress(current) : handleLocale(current),
  );
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
