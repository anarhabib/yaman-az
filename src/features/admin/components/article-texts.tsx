import type { ReactNode } from 'react';

import { type Locale, locales } from '@/types/tour';

import { TextArea, TextField } from './inputs';
import { LanguageSections } from './language-sections';

type Translation = { locale: string; title: string; body: string };

type ArticleTextsProps = {
  translations: Translation[];
  titleLabel: string;
  bodyLabel: string;
};

export function ArticleTexts(props: ArticleTextsProps) {
  const panels = locales.map((locale): [Locale, ReactNode] => {
    const text = props.translations.find((item) => item.locale === locale);

    return [
      locale,
      <>
        <TextField
          label={props.titleLabel}
          name={`title.${locale}`}
          defaultValue={text?.title}
        />
        <TextArea
          label={props.bodyLabel}
          name={`body.${locale}`}
          rows={8}
          defaultValue={text?.body}
        />
      </>,
    ];
  });

  return (
    <LanguageSections
      panels={Object.fromEntries(panels) as Record<Locale, ReactNode>}
    />
  );
}
