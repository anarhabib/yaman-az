import type { Metadata } from 'next';

import { fontClasses } from '@/lib/fonts';

import '../globals.css';

export const metadata: Metadata = {
  title: 'Admin | Yaman',
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <html lang="az" className={fontClasses} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
