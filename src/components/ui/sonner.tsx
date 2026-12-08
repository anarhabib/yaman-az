'use client';

import type { CSSProperties } from 'react';
import { CircleCheck } from 'lucide-react';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

// An ink panel with a lime mark, in the site's own colours.
const colors = {
  '--normal-bg': 'var(--foreground)',
  '--normal-text': 'var(--background)',
  // The outline keeps the panel visible over the dark footer.
  '--normal-border': 'color-mix(in srgb, var(--primary) 55%, transparent)',
  '--border-radius': 'var(--radius)',
} as CSSProperties;

const classNames = {
  toast: '!gap-3 !font-sans !text-base !shadow-xl',
  description: '!text-background/80',
  actionButton:
    '!bg-primary !text-primary-foreground !h-11 !rounded-full !px-4 !text-sm',
};

// Under the navbar: at the bottom it would open over the button just clicked,
// and a pointer resting on a toast keeps it from leaving.
const belowNavbar = { top: 'var(--header-clearance)' };

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="top-right"
      offset={belowNavbar}
      mobileOffset={belowNavbar}
      duration={3500}
      style={colors}
      icons={{ success: <CircleCheck className="text-primary size-5" /> }}
      toastOptions={{ classNames }}
      {...props}
    />
  );
}
