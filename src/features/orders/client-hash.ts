import 'server-only';

import { createHmac } from 'node:crypto';

import { headers } from 'next/headers';

import { getSecretKey } from '@/lib/supabase/service-client';

// For the rate limit. The address itself is never stored.
export async function getClientHash() {
  // Vercel writes this header itself, so a visitor cannot choose the value.
  const forwarded = (await headers()).get('x-forwarded-for') ?? 'unknown';
  const address = forwarded.split(',')[0].trim();

  return createHmac('sha256', getSecretKey()).update(address).digest('hex');
}
