import { getTranslations } from 'next-intl/server';

import { confirmLink } from '@/features/auth/actions/confirm';
import { AccountForm } from '@/features/auth/components/account-form';
import { AccountLink } from '@/features/auth/components/account-link';
import { AccountPage } from '@/features/auth/components/account-page';

// The e-mail links land here.
export default async function ConfirmPage({
  searchParams,
}: PageProps<'/[locale]/confirm'>) {
  const { token_hash: tokenHash, type } = await searchParams;
  const translate = await getTranslations('account');
  const kind = type === 'recovery' ? 'recovery' : 'email';

  return (
    <AccountPage title={translate(`titles.${kind}`)}>
      <p>{translate(`texts.${kind}`)}</p>
      <AccountForm
        action={confirmLink}
        submitLabel={translate(`actions.${kind}`)}
      >
        <input type="hidden" name="tokenHash" value={String(tokenHash ?? '')} />
        <input type="hidden" name="type" value={kind} />
      </AccountForm>
      <AccountLink href="/login">{translate('links.toSignIn')}</AccountLink>
    </AccountPage>
  );
}
