import { getTranslations } from 'next-intl/server';

import { signIn } from '@/features/auth/actions/session';
import { AccountForm } from '@/features/auth/components/account-form';
import { AccountLink } from '@/features/auth/components/account-link';
import { AccountPage } from '@/features/auth/components/account-page';
import { EmailField } from '@/features/auth/components/email-field';
import { PasswordField } from '@/features/auth/components/password-field';
import { requireVisitor } from '@/features/auth/current-account';

export default async function SignInPage() {
  await requireVisitor();
  const translate = await getTranslations('account');

  return (
    <AccountPage title={translate('titles.signIn')}>
      <AccountForm action={signIn} submitLabel={translate('actions.signIn')}>
        <EmailField />
        <PasswordField />
      </AccountForm>
      <div className="flex flex-col">
        <AccountLink href="/forgot-password">
          {translate('links.forgot')}
        </AccountLink>
        <AccountLink href="/register">
          {translate('links.toSignUp')}
        </AccountLink>
      </div>
    </AccountPage>
  );
}
