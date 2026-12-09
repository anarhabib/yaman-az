'use server';

import { redirect } from 'next/navigation';

import { createSessionClient } from '@/lib/supabase/server-client';

import { getAdminText } from '../admin-text.server';
import { getStaff } from '../auth';
import { readText } from '../form/read-form';
import type { FormState } from './save';

export async function signIn(
  _state: FormState,
  form: FormData,
): Promise<FormState> {
  const adminText = await getAdminText();
  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: readText(form, 'email'),
    password: String(form.get('password') ?? ''),
  });
  if (error) return { errors: [adminText.signIn.wrongCredentials] };

  if (!(await getStaff())) {
    // Customers keep their sessions on other devices.
    await supabase.auth.signOut({ scope: 'local' });

    return { errors: [adminText.signIn.notStaff] };
  }

  redirect('/admin');
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();

  redirect('/admin/login');
}
