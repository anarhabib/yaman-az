import { Globe } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { adminText } from '../admin-text';
import { signOut } from '../actions/session';
import { adminSections } from './admin-sections';

function SectionLinks({ isAdmin }: { isAdmin: boolean }) {
  const visible = adminSections.filter(
    (section) => isAdmin || !section.adminOnly,
  );

  return (
    // One scrolling row on phones, so the sticky bar stays low.
    <nav className="order-last flex w-full gap-1 overflow-x-auto lg:order-none lg:w-auto">
      {visible.map((section) => (
        <Button
          key={section.href}
          asChild
          variant="ghost"
          className="shrink-0 hover:bg-white/15 hover:text-white"
        >
          <Link href={section.href}>{section.label}</Link>
        </Button>
      ))}
    </nav>
  );
}

// The admin can jump straight to the public site and sign out from here.
function SessionActions() {
  return (
    <div className="ml-auto flex items-center gap-2">
      <Button
        asChild
        variant="ghost"
        className="hover:bg-white/15 hover:text-white"
      >
        <Link href="/">
          <Globe />
          {adminText.common.openSite}
        </Link>
      </Button>
      <form action={signOut}>
        <Button variant="secondary">{adminText.common.signOut}</Button>
      </form>
    </div>
  );
}

export function AdminNav({ isAdmin }: { isAdmin: boolean }) {
  return (
    <header className="sticky top-0 z-30 p-(--frame-inset)">
      <div className="bg-ink/70 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl p-2 pl-5 text-white shadow-lg backdrop-blur-2xl backdrop-saturate-150">
        <Link href="/admin" className="text-lg font-semibold">
          Yaman Admin
        </Link>
        <SectionLinks isAdmin={isAdmin} />
        <SessionActions />
      </div>
    </header>
  );
}
