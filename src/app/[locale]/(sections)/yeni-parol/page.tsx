import { getTranslations } from 'next-intl/server';

import { changePassword } from '@/features/auth/actions/password';
import { AccountForm } from '@/features/auth/components/account-form';
import { AccountLink } from '@/features/auth/components/account-link';
import { AccountPage } from '@/features/auth/components/account-page';
import { PasswordField } from '@/features/auth/components/password-field';
import { requireAccount } from '@/features/auth/current-account';

export default async function NewPasswordPage() {
  await requireAccount();
  const translate = await getTranslations('account');

  return (
    <AccountPage title={translate('titles.newPassword')}>
      <AccountForm
        action={changePassword}
        submitLabel={translate('actions.savePassword')}
      >
        <PasswordField isNew />
      </AccountForm>
      <AccountLink href="/kabinet">{translate('links.toCabinet')}</AccountLink>
    </AccountPage>
  );
}
