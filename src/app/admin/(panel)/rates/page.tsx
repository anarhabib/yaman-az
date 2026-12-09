import { getAdminText } from '@/features/admin/admin-text.server';
import { saveRates } from '@/features/admin/actions/rates';
import { requireStaff } from '@/features/admin/auth';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';

export default async function RatesPage() {
  const adminText = await getAdminText();
  const { supabase } = await requireStaff();
  const { data, error } = await supabase
    .from('exchange_rates')
    .select('currency, rate_to_azn')
    .order('currency', { ascending: false });
  if (error) throw new Error(error.message);

  return (
    <>
      <h1 className="mb-3 text-3xl">{adminText.rates.title}</h1>
      <p className="text-muted-foreground mb-5">{adminText.rates.text}</p>
      <EditForm action={saveRates}>
        {data.map((rate) => (
          <TextField
            key={rate.currency}
            label={`1 ${rate.currency} = AZN`}
            name={rate.currency}
            type="number"
            step="0.0001"
            min="0.0001"
            required
            defaultValue={rate.rate_to_azn}
          />
        ))}
      </EditForm>
    </>
  );
}
