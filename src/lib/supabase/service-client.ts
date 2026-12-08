import 'server-only';

import { createClient } from '@supabase/supabase-js';

import type { Database } from '@/types/database';

import { getSupabaseEnv } from './env';

export function getSecretKey() {
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!secretKey) {
    throw new Error('SUPABASE_SECRET_KEY is missing. See .env.example.');
  }

  return secretKey;
}

// Bypasses RLS: only for database functions that visitors may not call.
export function createServiceClient() {
  const { url } = getSupabaseEnv();

  return createClient<Database>(url, getSecretKey(), {
    auth: { persistSession: false },
  });
}
