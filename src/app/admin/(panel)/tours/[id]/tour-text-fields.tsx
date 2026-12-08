import { adminText } from '@/features/admin/admin-text';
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
  { key: 'included', label: adminText.tour.included },
  { key: 'excluded', label: adminText.tour.excluded },
] as const;

export function TourTextFields({ locale, text }: FieldsProps) {
  return (
    <>
      <TextField
        label={adminText.fields.title}
        name={`title.${locale}`}
        defaultValue={text?.title}
      />
      <TextArea
        label={adminText.tour.summary}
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
