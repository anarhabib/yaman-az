'use server';

import { getLocale } from 'next-intl/server';

import { createSessionClient } from '@/lib/supabase/server-client';

import {
  checkEmail,
  checkPassword,
  checkProfile,
  readField,
  readProfile,
} from '../account-form';
import { toAccountError } from '../auth-error';
import { type AccountState, failed, succeeded } from '../form-state';

export async function signUp(
  _state: AccountState,
  form: FormData,
): Promise<AccountState> {
  const email = readField(form, 'email');
  const password = String(form.get('password') ?? '');
  const { fullName, phone } = readProfile(form);
  const locale = await getLocale();
  const errors = [
    ...checkProfile({ fullName, phone }),
    ...checkEmail(email),
    ...checkPassword(password),
  ];
  if (errors.length > 0) return failed(...errors);

  const supabase = await createSessionClient();
  // A database trigger copies these into the profile.
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, phone, locale } },
  });
  if (error) return failed(toAccountError(error));

  // The same answer for a taken address, so accounts cannot be guessed.
  return succeeded('confirmationSent');
}
