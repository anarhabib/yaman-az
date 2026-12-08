import { Montserrat, Source_Sans_3 } from 'next/font/google';

const heading = Montserrat({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-heading',
});

const body = Source_Sans_3({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-body',
});

export const fontClasses = `${heading.variable} ${body.variable}`;
