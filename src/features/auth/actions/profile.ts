'use server';

import { checkProfile, readProfile } from '../account-form';
import { requireAccount } from '../current-account';
import { type AccountState, failed, succeeded } from '../form-state';

export async function saveProfile(
  _state: AccountState,
  form: FormData,
): Promise<AccountState> {
  const profile = readProfile(form);
  const errors = checkProfile(profile);
  if (errors.length > 0) return failed(...errors);

  const { supabase, user } = await requireAccount();
  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: profile.fullName,
      phone: profile.phone || null,
      locale: profile.locale,
    })
    .eq('id', user.id);
  if (error) return failed('failed');

  // The mail templates read the language from the sign-in account.
  await supabase.auth.updateUser({ data: { locale: profile.locale } });

  return succeeded('profileSaved');
}
