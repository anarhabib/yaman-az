'use server';

import { createSessionClient } from '@/lib/supabase/server-client';

import { readField } from '../account-form';
import { toAccountError } from '../auth-error';
import { redirectTo } from '../current-account';
import { type AccountState, failed } from '../form-state';

export async function signIn(
  _state: AccountState,
  form: FormData,
): Promise<AccountState> {
  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: readField(form, 'email'),
    password: String(form.get('password') ?? ''),
  });
  if (error) return failed(toAccountError(error));

  return redirectTo('/account');
}

export async function signOut() {
  const supabase = await createSessionClient();
  // Only this device; the others stay signed in.
  await supabase.auth.signOut({ scope: 'local' });

  await redirectTo('/login');
}
