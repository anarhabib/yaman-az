import { getTranslations } from 'next-intl/server';

import { Button } from '@/components/ui/button';
import { signOut } from '@/features/auth/actions/session';
import { AccountLink } from '@/features/auth/components/account-link';

import { ProfileSection } from './profile-section';

export async function DetailsTab() {
  const translate = await getTranslations('account');

  return (
    <>
      <ProfileSection />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <AccountLink href="/new-password">
          {translate('links.changePassword')}
        </AccountLink>
        <form action={signOut}>
          <Button variant="outline">{translate('actions.signOut')}</Button>
        </form>
      </div>
    </>
  );
}
