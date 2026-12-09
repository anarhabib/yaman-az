import { Labelled } from '@/components/common/labelled';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { savePartner } from '@/features/admin/actions/partners';
import { adminText } from '@/features/admin/admin-text';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';
import { partnerTypes } from '@/features/admin/form/parse-partner';

const text = adminText.partners;

export type PartnerRecord = {
  id: string;
  name: string;
  type: string;
  reimbursement_percent: number;
  is_active: boolean;
};

function TypeField({ value }: { value?: string }) {
  return (
    <Labelled label={text.type}>
      <NativeSelect name="type" defaultValue={value ?? 'hotel'}>
        {partnerTypes.map((type) => (
          <NativeSelectOption key={type} value={type}>
            {text.types[type]}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Labelled>
  );
}

function PartnerFields({ partner }: { partner?: PartnerRecord }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <TextField
        label={text.name}
        name="name"
        required
        maxLength={80}
        defaultValue={partner?.name}
      />
      <TypeField value={partner?.type} />
      <TextField
        label={text.percent}
        hint={text.percentHint}
        name="percent"
        type="number"
        inputMode="decimal"
        step="0.01"
        min="0"
        max="100"
        required
        defaultValue={partner?.reimbursement_percent ?? 100}
      />
    </div>
  );
}

function ActiveField({ isActive }: { isActive: boolean }) {
  return (
    <Label className="min-h-11 gap-3 self-start">
      <Checkbox
        name="isActive"
        defaultChecked={isActive}
        className="bg-card size-5"
      />
      {text.active}. {text.activeHint}
    </Label>
  );
}

// One form for a new partner and for a change: with a partner it saves that
// one, without it adds a new one.
export function PartnerForm({ partner }: { partner?: PartnerRecord }) {
  return (
    <EditForm
      action={savePartner.bind(null, partner?.id ?? null)}
      submitLabel={partner ? adminText.common.save : text.create}
    >
      <PartnerFields partner={partner} />
      {partner && <ActiveField isActive={partner.is_active} />}
    </EditForm>
  );
}
