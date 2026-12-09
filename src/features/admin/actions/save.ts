import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import type { Json } from '@/types/database';

import { requireStaff } from '../auth';
import { describeDbError } from '../form/db-error';
import type { ParseResult } from '../form/parse-result';

export type FormState = { errors: string[] };

type SaveName = 'save_tour' | 'save_news' | 'save_info_page';

export async function saveContent(
  name: SaveName,
  parsed: ParseResult<Json>,
  listPath: string,
): Promise<FormState> {
  const { supabase } = await requireStaff();
  if (!parsed.ok) return { errors: parsed.errors };

  const { error } = await supabase.rpc(name, { payload: parsed.payload });
  if (error) return { errors: [await describeDbError(error)] };

  revalidatePath(listPath);
  redirect(listPath);
}
