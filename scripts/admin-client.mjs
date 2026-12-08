import { createClient } from '@supabase/supabase-js';

// The secret key bypasses RLS. This client is for local scripts and tests.
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error('Supabase values are missing from .env');
  }

  return createClient(url, secretKey, { auth: { persistSession: false } });
}

export function assertOk({ data, error }, step) {
  if (error) throw new Error(`${step}: ${error.message}`);

  return data;
}
