import { createServerClient, type SetAllCookies } from '@supabase/ssr';
import type { NextRequest, NextResponse } from 'next/server';

import { getSupabaseEnv } from './env';

type Respond = (request: NextRequest) => NextResponse;

// The response is built after the refresh, so that it forwards the new
// cookies to the page together with whatever else it does (rewrite, redirect).
export async function refreshSession(request: NextRequest, respond: Respond) {
  const { url, key } = getSupabaseEnv();
  const written: Parameters<SetAllCookies>[0] = [];
  const cacheHeaders = new Headers();

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list, headers) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        written.push(...list);
        Object.entries(headers).forEach((entry) => cacheHeaders.set(...entry));
      },
    },
  });
  await supabase.auth.getClaims();

  const response = respond(request);
  written.forEach(({ name, value, options }) =>
    response.cookies.set(name, value, options),
  );
  cacheHeaders.forEach((value, name) => response.headers.set(name, value));

  return response;
}
