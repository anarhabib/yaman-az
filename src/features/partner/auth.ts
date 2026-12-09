import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { createServiceClient } from '@/lib/supabase/service-client';
import { createSessionClient } from '@/lib/supabase/server-client';

import { readQrToken } from './qr-token';

// The database refuses with 42501 unless the user has the partner role and
// belongs to an active partner.
const notPartnerCode = '42501';

export async function getPartner() {
  const supabase = await createSessionClient();
  // getUser asks the auth server, so a forged cookie is not trusted.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await createServiceClient().rpc('partner_context', {
    actor: user.id,
  });
  if (error?.code === notPartnerCode) return null;
  if (error || !data[0]) throw new Error(`partner context: ${error?.message}`);

  const { partner_id: id, name, type } = data[0];

  return { user, partner: { id, name, type } };
}

// The sign-in page keeps the QR code of the link, so a worker who opened it
// without being signed in finds the customer right after signing in.
async function signInAddress() {
  const address = (await headers()).get('x-panel-address') ?? '';
  const code = readQrToken(
    new URL(address, 'http://panel').searchParams.get('code') ?? '',
  );

  return code ? `/partner/login?code=${code}` : '/partner/login';
}

// Called by every partner page and action. The database checks it again.
export async function requirePartner() {
  const partner = await getPartner();
  if (!partner) redirect(await signInAddress());

  return partner;
}
