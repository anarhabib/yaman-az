import { LanguageSections } from '@/features/admin/components/language-sections';

import { TourTextFields, type TourTranslation } from './tour-text-fields';

type TourTextsProps = { translations: TourTranslation[] };

export function TourTexts({ translations }: TourTextsProps) {
  return (
    <LanguageSections>
      {(locale) => (
        <TourTextFields
          locale={locale}
          text={translations.find((item) => item.locale === locale)}
        />
      )}
    </LanguageSections>
  );
}
