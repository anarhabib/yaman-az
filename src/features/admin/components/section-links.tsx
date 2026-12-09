'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { cn } from 'cn';

import { useAdminText } from '../admin-text';
import { adminSections } from './admin-sections';

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

type SectionLinkProps = {
  section: (typeof adminSections)[number];
  pathname: string;
};

function SectionLink({ section, pathname }: SectionLinkProps) {
  const adminText = useAdminText();
  const isHere = isCurrent(pathname, section.href);

  return (
    <Button
      asChild
      variant="ghost"
      className={cn(
        'shrink-0 hover:bg-white/15 hover:text-white',
        isHere && 'bg-white/20',
      )}
    >
      <Link href={section.href} aria-current={isHere ? 'page' : undefined}>
        {adminText.sections[section.key]}
      </Link>
    </Button>
  );
}

export function SectionLinks({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  const visible = adminSections.filter(
    (section) => isAdmin || !section.adminOnly,
  );

  return (
    // Own row on small screens, scrolling sideways when it does not fit.
    <nav className="order-last -mx-1 flex w-full gap-1 overflow-x-auto px-1 xl:order-none xl:mx-0 xl:w-auto xl:min-w-0 xl:flex-1 xl:px-0">
      {visible.map((section) => (
        <SectionLink key={section.href} section={section} pathname={pathname} />
      ))}
    </nav>
  );
}
