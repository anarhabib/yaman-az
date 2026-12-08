import { createClient } from '@supabase/supabase-js';

import type { Database } from '@/types/database';

import { getSupabaseEnv } from './env';

// No cookies: public pages always read as an anonymous visitor.
export function createPublicClient() {
  const { url, key } = getSupabaseEnv();

  return createClient<Database>(url, key, { auth: { persistSession: false } });
}
