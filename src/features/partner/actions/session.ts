'use server';

import { redirect } from 'next/navigation';

import type { FormState } from '@/features/admin/actions/save';
import { readText } from '@/features/admin/form/read-form';
import { createSessionClient } from '@/lib/supabase/server-client';

import { getPartner } from '../auth';
import { getPartnerText } from '../partner-text.server';
import { readQrToken } from '../qr-token';

export async function signInPartner(
  _state: FormState,
  form: FormData,
): Promise<FormState> {
  const partnerText = await getPartnerText();
  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: readText(form, 'email'),
    password: String(form.get('password') ?? ''),
  });
  if (error) return { errors: [partnerText.signIn.wrongCredentials] };

  if (!(await getPartner())) {
    // Other devices of this person stay signed in.
    await supabase.auth.signOut({ scope: 'local' });

    return { errors: [partnerText.signIn.notPartner] };
  }

  const code = readQrToken(readText(form, 'code'));
  redirect(code ? `/partner?code=${code}` : '/partner');
}

export async function signOutPartner() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();

  redirect('/partner/login');
}
