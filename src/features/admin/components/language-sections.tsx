import type { ReactNode } from 'react';

import { locales } from '@/types/tour';

const names = { az: 'Azərbaycanca', ru: 'Rusca', en: 'İngiliscə' };

type LanguageSectionsProps = {
  children: (locale: string) => ReactNode;
};

export function LanguageSections({ children }: LanguageSectionsProps) {
  return (
    <>
      <p className="text-muted text-base">
        Rus və ingilis mətni boş qalsa, saytda Azərbaycanca göstərilir.
      </p>
      {locales.map((locale) => (
        <details
          key={locale}
          open={locale === 'az'}
          className="border-line rounded-xl border px-4"
        >
          <summary className="min-h-12 cursor-pointer content-center font-semibold">
            {names[locale]}
          </summary>
          <div className="flex flex-col gap-3 pb-4">{children(locale)}</div>
        </details>
      ))}
    </>
  );
}
