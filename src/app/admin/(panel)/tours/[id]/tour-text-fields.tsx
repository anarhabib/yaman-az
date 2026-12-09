import { useAdminText } from '@/features/admin/admin-text';
import { TextArea, TextField } from '@/features/admin/components/inputs';

export type TourTranslation = {
  locale: string;
  title: string;
  summary: string;
  included: string[];
  excluded: string[];
};

type FieldsProps = { locale: string; text?: TourTranslation };

const listFields = ['included', 'excluded'] as const;

export function TourTextFields({ locale, text }: FieldsProps) {
  const adminText = useAdminText();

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
      {listFields.map((key) => (
        <TextArea
          key={key}
          label={adminText.tour[key]}
          name={`${key}.${locale}`}
          defaultValue={text?.[key].join('\n')}
        />
      ))}
    </>
  );
}
