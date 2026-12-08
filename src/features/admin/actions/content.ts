'use server';

import { parseInfoPage, parseNews } from '../form/parse-content';
import { parseTour } from '../form/parse-tour';
import { type FormState, saveContent } from './save';

export async function saveTour(_state: FormState, form: FormData) {
  return saveContent('save_tour', parseTour(form), '/admin/turlar');
}

export async function saveNews(_state: FormState, form: FormData) {
  return saveContent('save_news', parseNews(form), '/admin/xeberler');
}

export async function saveInfoPage(_state: FormState, form: FormData) {
  return saveContent('save_info_page', parseInfoPage(form), '/admin/info');
}
