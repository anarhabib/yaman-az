'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { cn } from 'cn';

import { adminSections } from './admin-sections';

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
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
        <Button
          key={section.href}
          asChild
          variant="ghost"
          className={cn(
            'shrink-0 hover:bg-white/15 hover:text-white',
            isCurrent(pathname, section.href) && 'bg-white/20',
          )}
        >
          <Link
            href={section.href}
            aria-current={
              isCurrent(pathname, section.href) ? 'page' : undefined
            }
          >
            {section.label}
          </Link>
        </Button>
      ))}
    </nav>
  );
}
