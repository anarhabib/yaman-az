import { UserRound } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { NavPending } from '@/components/motion/nav-pending';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

// No full prefetch: where this leads depends on who is signed in.
export function AccountButton() {
  const translate = useTranslations('nav');

  return (
    <Button
      asChild
      variant="ghost"
      size="icon"
      className="hover:bg-white/15 hover:text-white"
    >
      <Link href="/kabinet" aria-label={translate('account')}>
        <UserRound />
        <NavPending />
      </Link>
    </Button>
  );
}
