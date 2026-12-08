import type { Metadata } from 'next';

import './globals.css';

export const metadata: Metadata = {
  title: 'Yaman Shop & Travel',
  description: 'Bakıdan turlar',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="az">
      <body>{children}</body>
    </html>
  );
}
