import { LanguageSections } from '@/features/admin/components/language-sections';

import { TourTextFields, type TourTranslation } from './tour-text-fields';

type TourTextsProps = { translations: TourTranslation[] };

export function TourTexts({ translations }: TourTextsProps) {
  const fields = (locale: string) => (
    <TourTextFields
      locale={locale}
      text={translations.find((item) => item.locale === locale)}
    />
  );

  return (
    <LanguageSections
      panels={{ az: fields('az'), ru: fields('ru'), en: fields('en') }}
    />
  );
}
