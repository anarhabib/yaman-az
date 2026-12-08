import createIntlMiddleware from 'next-intl/middleware';
import { type NextRequest, NextResponse } from 'next/server';

import { routing } from './i18n/routing';
import { refreshSession } from './lib/supabase/refresh-session';

const handleLocale = createIntlMiddleware(routing);

// The admin panel has one language, so it skips the locale routing.
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  return refreshSession(request, (current) =>
    isAdmin ? NextResponse.next({ request: current }) : handleLocale(current),
  );
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
