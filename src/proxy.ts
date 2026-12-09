import createIntlMiddleware from 'next-intl/middleware';
import { type NextRequest, NextResponse } from 'next/server';

import { routing } from './i18n/routing';
import { refreshSession } from './lib/supabase/refresh-session';

const handleLocale = createIntlMiddleware(routing);

// The admin and partner panels have one language, so they skip the locale
// routing.
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPanel = ['/admin', '/partner'].some(
    (panel) => pathname === panel || pathname.startsWith(`${panel}/`),
  );

  return refreshSession(request, (current) =>
    isPanel ? NextResponse.next({ request: current }) : handleLocale(current),
  );
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
