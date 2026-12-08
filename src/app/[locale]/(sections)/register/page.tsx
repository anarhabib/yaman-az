import { getTranslations } from 'next-intl/server';

import { signUp } from '@/features/auth/actions/sign-up';
import { AccountForm } from '@/features/auth/components/account-form';
import { AccountLink } from '@/features/auth/components/account-link';
import { AccountPage } from '@/features/auth/components/account-page';
import { EmailField } from '@/features/auth/components/email-field';
import { PasswordField } from '@/features/auth/components/password-field';
import { PersonFields } from '@/features/auth/components/person-fields';
import { requireVisitor } from '@/features/auth/current-account';

export default async function SignUpPage() {
  await requireVisitor();
  const translate = await getTranslations('account');

  return (
    <AccountPage title={translate('titles.signUp')}>
      <AccountForm action={signUp} submitLabel={translate('actions.signUp')}>
        <PersonFields />
        <EmailField />
        <PasswordField isNew />
      </AccountForm>
      <AccountLink href="/login">{translate('links.toSignIn')}</AccountLink>
    </AccountPage>
  );
}
