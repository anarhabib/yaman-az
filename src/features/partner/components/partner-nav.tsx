import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { PanelLocaleSwitcher } from '@/features/panel/components/panel-locale-switcher';

import { signOutPartner } from '../actions/session';
import { usePartnerText } from '../partner-text';

function PartnerLinks() {
  const partnerText = usePartnerText();
  const links = [
    { href: '/partner', label: partnerText.nav.operations },
    { href: '/partner/report', label: partnerText.nav.report },
  ];

  return (
    <nav className="order-last flex w-full gap-1 sm:order-none sm:w-auto">
      {links.map(({ href, label }) => (
        <Button
          key={href}
          asChild
          variant="ghost"
          className="hover:bg-white/15 hover:text-white"
        >
          <Link href={href}>{label}</Link>
        </Button>
      ))}
    </nav>
  );
}

export function PartnerNav({ partnerName }: { partnerName: string }) {
  const partnerText = usePartnerText();

  return (
    <header className="sticky top-0 z-30 p-(--frame-inset)">
      <div className="bg-ink/70 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl p-2 pl-5 text-white shadow-lg backdrop-blur-2xl backdrop-saturate-150">
        <Link href="/partner" className="text-lg font-semibold">
          {partnerName}
        </Link>
        <PartnerLinks />
        <div className="ml-auto flex items-center gap-2">
          <PanelLocaleSwitcher />
          <form action={signOutPartner}>
            <Button variant="secondary">{partnerText.common.signOut}</Button>
          </form>
        </div>
      </div>
    </header>
  );
}
