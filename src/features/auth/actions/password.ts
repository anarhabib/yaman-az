'use server';

import { createSessionClient } from '@/lib/supabase/server-client';

import { checkEmail, checkPassword, readField } from '../account-form';
import { toAccountError } from '../auth-error';
import { requireAccount } from '../current-account';
import { type AccountState, failed, succeeded } from '../form-state';

export async function requestPasswordReset(
  _state: AccountState,
  form: FormData,
): Promise<AccountState> {
  const email = readField(form, 'email');
  const errors = checkEmail(email);
  if (errors.length > 0) return failed(...errors);

  const supabase = await createSessionClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email);

  // Other failures are not shown: they could reveal which addresses exist.
  if (error && toAccountError(error) === 'tooMany') return failed('tooMany');

  return succeeded('resetSent');
}

export async function changePassword(
  _state: AccountState,
  form: FormData,
): Promise<AccountState> {
  const password = String(form.get('password') ?? '');
  const errors = checkPassword(password);
  if (errors.length > 0) return failed(...errors);

  const { supabase } = await requireAccount();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return failed(toAccountError(error));

  return succeeded('passwordChanged');
}
