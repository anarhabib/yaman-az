'use server';

import { createSessionClient } from '@/lib/supabase/server-client';

import { readField } from '../account-form';
import { redirectTo } from '../current-account';
import { type AccountState, failed } from '../form-state';

// Runs on a button press: mail scanners that open links cannot use them up.
export async function confirmLink(
  _state: AccountState,
  form: FormData,
): Promise<AccountState> {
  const type = readField(form, 'type') === 'recovery' ? 'recovery' : 'email';
  const supabase = await createSessionClient();
  const { error } = await supabase.auth.verifyOtp({
    type,
    token_hash: readField(form, 'tokenHash'),
  });
  if (error) return failed('link');

  return redirectTo(type === 'recovery' ? '/new-password' : '/account');
}
