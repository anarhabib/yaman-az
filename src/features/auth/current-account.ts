import { getLocale } from 'next-intl/server';

import { redirect } from '@/i18n/navigation';
import { createSessionClient } from '@/lib/supabase/server-client';

export async function getAccount() {
  const supabase = await createSessionClient();
  // getUser asks the auth server, so a forged cookie is not trusted.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user ? { supabase, user } : null;
}

export async function redirectTo(href: string) {
  return redirect({ href, locale: await getLocale() });
}

// Called by every account page and action. RLS is the final check behind it.
export async function requireAccount() {
  return (await getAccount()) ?? redirectTo('/giris');
}

// For the sign-in and sign-up pages.
export async function requireVisitor() {
  if (await getAccount()) await redirectTo('/kabinet');
}
