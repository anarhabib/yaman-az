import { getTranslations } from 'next-intl/server';

import { saveProfile } from '@/features/auth/actions/profile';
import { AccountForm } from '@/features/auth/components/account-form';
import { LocaleField } from '@/features/auth/components/locale-field';
import { PersonFields } from '@/features/auth/components/person-fields';
import { requireAccount } from '@/features/auth/current-account';

export async function ProfileSection() {
  const { supabase, user } = await requireAccount();
  // Staff may read every profile, so the filter is not left to RLS.
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('full_name, phone, locale')
    .eq('id', user.id)
    .single();
  if (error) throw new Error(`profile: ${error.message}`);

  const translate = await getTranslations('account');

  return (
    <>
      <p className="text-muted-foreground break-all">{user.email}</p>
      <AccountForm
        action={saveProfile}
        submitLabel={translate('actions.save')}
        keepAfterSuccess
      >
        <PersonFields
          fullName={profile.full_name}
          phone={profile.phone ?? ''}
        />
        <LocaleField value={profile.locale} />
      </AccountForm>
    </>
  );
}
