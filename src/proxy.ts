import createIntlMiddleware from 'next-intl/middleware';

import { routing } from './i18n/routing';

// Stage (c) adds the Supabase session refresh here.
export default createIntlMiddleware(routing);

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
