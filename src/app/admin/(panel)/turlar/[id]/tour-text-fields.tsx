import { TextArea, TextField } from '@/features/admin/components/inputs';

export type TourTranslation = {
  locale: string;
  title: string;
  summary: string;
  included: string[];
  excluded: string[];
};

type FieldsProps = { locale: string; text?: TourTranslation };

const listFields = [
  { key: 'included', label: 'Qiymətə daxildir (hər sətirdə bir bənd)' },
  { key: 'excluded', label: 'Daxil deyil (hər sətirdə bir bənd)' },
] as const;

export function TourTextFields({ locale, text }: FieldsProps) {
  return (
    <>
      <TextField
        label="Başlıq"
        name={`title.${locale}`}
        defaultValue={text?.title}
      />
      <TextArea
        label="Qısa təsvir"
        name={`summary.${locale}`}
        defaultValue={text?.summary}
      />
      {listFields.map(({ key, label }) => (
        <TextArea
          key={key}
          label={label}
          name={`${key}.${locale}`}
          defaultValue={text?.[key].join('\n')}
        />
      ))}
    </>
  );
}
