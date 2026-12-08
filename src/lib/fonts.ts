import { Inter_Tight } from 'next/font/google';

const interTight = Inter_Tight({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-inter-tight',
});

export const fontClasses = interTight.variable;
