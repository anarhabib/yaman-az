'use server';

import { redirect } from 'next/navigation';

import { requireStaff } from '../auth';
import { describeDbError } from '../form/db-error';

const lists = {
  tours: '/admin/tours',
  news: '/admin/news',
  info_pages: '/admin/info',
} as const;

export type RemovableTable = keyof typeof lists;

// Returns only when the row could not be deleted.
export async function removeRow(
  table: RemovableTable,
  id: string,
): Promise<string> {
  const { supabase } = await requireStaff();
  // Arguments of a server action come from the browser, so check them.
  if (!Object.hasOwn(lists, table)) throw new Error('Unknown table');

  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) return describeDbError(error);

  redirect(lists[table]);
}
