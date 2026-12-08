import { getAccount } from '@/features/auth/current-account';

export type OrderDefaults = {
  contactName?: string;
  phone?: string;
  email?: string;
};

// A signed-in customer does not type their details again.
export async function getOrderDefaults(): Promise<OrderDefaults> {
  const account = await getAccount();
  if (!account) return {};

  const { supabase, user } = account;
  const { data } = await supabase
    .from('profiles')
    .select('full_name, phone')
    .eq('id', user.id)
    .maybeSingle();

  return {
    contactName: data?.full_name,
    phone: data?.phone ?? '',
    email: user.email,
  };
}
