import { addPartnerWorker } from '@/features/admin/actions/partners';
import { useAdminText } from '@/features/admin/admin-text';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';

export function AddWorkerForm({ partnerId }: { partnerId: string }) {
  const text = useAdminText().partners.workers;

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
