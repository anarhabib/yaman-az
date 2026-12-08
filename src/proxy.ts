import createIntlMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';

import { routing } from './i18n/routing';
import { refreshSession } from './lib/supabase/refresh-session';

const handleLocale = createIntlMiddleware(routing);

// The admin panel has one language and needs a fresh sign-in session.
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  return isAdmin ? refreshSession(request) : handleLocale(request);
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
