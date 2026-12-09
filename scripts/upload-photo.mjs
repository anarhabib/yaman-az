import { readFile } from 'node:fs/promises';

import { assertOk } from './admin-client.mjs';

export async function uploadPhoto(client, fileName) {
  const file = new URL(
    `../supabase/seed-data/photos/${fileName}`,
    import.meta.url,
  );
  const path = `sample/${fileName}`;
  const uploaded = await client.storage
    .from('tour-images')
    .upload(path, await readFile(file), {
      contentType: 'image/jpeg',
      upsert: true,
    });
  assertOk(uploaded, `upload ${fileName}`);

  return path;
}
