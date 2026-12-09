import { Globe } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { PanelLocaleSwitcher } from '@/features/panel/components/panel-locale-switcher';

import { useAdminText } from '../admin-text';
import { signOut } from '../actions/session';
import { SectionLinks } from './section-links';

// The admin can jump straight to the public site and sign out from here.
function SessionActions() {
  const adminText = useAdminText();

  return (
    <div className="ml-auto flex shrink-0 items-center gap-2 xl:order-last">
      <PanelLocaleSwitcher />
      <Button
        asChild
        variant="ghost"
        className="px-3 hover:bg-white/15 hover:text-white sm:px-5"
      >
        <Link href="/">
          <Globe />
          <span className="max-[24rem]:sr-only">
            {adminText.common.openSite}
          </span>
        </Link>
      </Button>
      <form action={signOut}>
        <Button variant="secondary">{adminText.common.signOut}</Button>
      </form>
    </div>
  );
}

// Brand and actions share the top row; the sections get a row of their own
// until the screen is wide enough to hold everything in one line.
export function AdminNav({ isAdmin }: { isAdmin: boolean }) {
  return (
    <header className="sticky top-0 z-30 p-(--frame-inset)">
      <div className="bg-ink/70 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-3xl p-2 pl-5 text-white shadow-lg backdrop-blur-2xl backdrop-saturate-150">
        <Link href="/admin" className="shrink-0 text-lg font-semibold">
          Yaman Admin
        </Link>
        <SessionActions />
        <SectionLinks isAdmin={isAdmin} />
      </div>
    </header>
  );
}
