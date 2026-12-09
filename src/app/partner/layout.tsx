import type { Metadata } from 'next';

import { Toaster } from '@/components/ui/sonner';
import { fontClasses } from '@/lib/fonts';

import '../globals.css';

export const metadata: Metadata = {
  title: 'Tərəfdaş | Yaman',
  robots: { index: false, follow: false },
};

export default function PartnerRootLayout({
  children,
}: LayoutProps<'/partner'>) {
  return (
    <html lang="az" className={fontClasses} data-scroll-behavior="smooth">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
