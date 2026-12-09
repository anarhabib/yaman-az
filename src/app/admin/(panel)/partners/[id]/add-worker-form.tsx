import { addPartnerWorker } from '@/features/admin/actions/partners';
import { adminText } from '@/features/admin/admin-text';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';

const text = adminText.partners.workers;

export function AddWorkerForm({ partnerId }: { partnerId: string }) {
  return (
    <EditForm
      action={addPartnerWorker.bind(null, partnerId)}
      submitLabel={text.add}
    >
      <div className="max-w-md">
        <TextField
          label={text.email}
          name="email"
          type="email"
          required
          autoComplete="off"
        />
      </div>
    </EditForm>
  );
}
