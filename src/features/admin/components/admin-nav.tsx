import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { adminText } from '../admin-text';
import { signOut } from '../actions/session';
import { adminSections } from './admin-sections';

export function AdminNav({ isAdmin }: { isAdmin: boolean }) {
  const visible = adminSections.filter(
    (section) => isAdmin || !section.adminOnly,
  );

  return (
    <header className="sticky top-0 z-30 p-2 sm:p-3">
      <div className="bg-ink/70 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl p-2 pl-5 text-white shadow-lg backdrop-blur-2xl backdrop-saturate-150">
        <Link href="/admin" className="text-lg font-semibold">
          Yaman Admin
        </Link>
        {/* One scrolling row on phones, so the sticky bar stays low. */}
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
        <form action={signOut} className="ml-auto">
          <Button variant="secondary">{adminText.common.signOut}</Button>
        </form>
      </div>
    </header>
  );
}
