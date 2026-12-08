import { getTranslations } from 'next-intl/server';

import { requestPasswordReset } from '@/features/auth/actions/password';
import { AccountForm } from '@/features/auth/components/account-form';
import { AccountLink } from '@/features/auth/components/account-link';
import { AccountPage } from '@/features/auth/components/account-page';
import { EmailField } from '@/features/auth/components/email-field';

export default async function ResetPasswordPage() {
  const translate = await getTranslations('account');

  return (
    <AccountPage title={translate('titles.reset')}>
      <p>{translate('texts.reset')}</p>
      <AccountForm
        action={requestPasswordReset}
        submitLabel={translate('actions.sendReset')}
      >
        <EmailField />
      </AccountForm>
      <AccountLink href="/giris">{translate('links.toSignIn')}</AccountLink>
    </AccountPage>
  );
}
