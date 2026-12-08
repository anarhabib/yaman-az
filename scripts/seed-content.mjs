import { assertOk } from './admin-client.mjs';
import { uploadPhoto } from './upload-photo.mjs';

async function insertWithTranslations(client, tables, row, translations) {
  const inserted = await client
    .from(tables.parent)
    .insert(row)
    .select('id')
    .single();
  const { id } = assertOk(inserted, `insert ${row.slug}`);
  const rows = translations.map((text) => ({ ...text, [tables.key]: id }));

  assertOk(await client.from(tables.child).insert(rows), tables.child);
}

export async function seedNews(client, samples) {
  const tables = {
    parent: 'news',
    child: 'news_translations',
    key: 'news_id',
  };

  for (const { translations, image_path, ...item } of samples) {
    const row = { ...item, image_path: await uploadPhoto(client, image_path) };
    await insertWithTranslations(client, tables, row, translations);
  }
}

export async function seedInfo(client, samples) {
  const tables = {
    parent: 'info_pages',
    child: 'info_page_translations',
    key: 'page_id',
  };

  for (const { translations, ...page } of samples) {
    await insertWithTranslations(client, tables, page, translations);
  }
}
