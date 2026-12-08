// Read by full name, so that Next.js can inline them in browser code.
export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error('Supabase values are missing. See .env.example.');
  }

  return { url, key };
}
