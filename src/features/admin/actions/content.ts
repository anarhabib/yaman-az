'use server';

import { getAdminText } from '../admin-text.server';
import { parseInfoPage, parseNews } from '../form/parse-content';
import { parseTour } from '../form/parse-tour';
import { type FormState, saveContent } from './save';

export async function saveTour(_state: FormState, form: FormData) {
  const adminText = await getAdminText();

  return saveContent('save_tour', parseTour(form, adminText), '/admin/tours');
}

export async function saveNews(_state: FormState, form: FormData) {
  const adminText = await getAdminText();

  return saveContent('save_news', parseNews(form, adminText), '/admin/news');
}

export async function saveInfoPage(_state: FormState, form: FormData) {
  const adminText = await getAdminText();
  const parsed = parseInfoPage(form, adminText);

  return saveContent('save_info_page', parsed, '/admin/info');
}
