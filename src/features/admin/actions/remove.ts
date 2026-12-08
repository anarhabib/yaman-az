'use server';

import { redirect } from 'next/navigation';

import { requireStaff } from '../auth';

const lists = {
  tours: '/admin/turlar',
  news: '/admin/xeberler',
  info_pages: '/admin/info',
} as const;

export type RemovableTable = keyof typeof lists;

export async function removeRow(table: RemovableTable, id: string) {
  const { supabase } = await requireStaff();
  // Arguments of a server action come from the browser, so check them.
  if (!Object.hasOwn(lists, table)) throw new Error('Unknown table');

  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) throw new Error(error.message);

  redirect(lists[table]);
}
