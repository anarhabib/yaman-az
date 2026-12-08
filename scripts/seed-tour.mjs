import { assertOk } from './admin-client.mjs';
import { uploadPhoto } from './upload-photo.mjs';

async function insertRows(client, table, rows) {
  assertOk(await client.from(table).insert(rows), `insert ${table}`);
}

export async function seedTour(client, sample) {
  const { translations, departures, images, ...tour } = sample;
  const inserted = await client
    .from('tours')
    .insert(tour)
    .select('id')
    .single();
  const { id } = assertOk(inserted, `insert ${tour.slug}`);
  const withTourId = (row) => ({ ...row, tour_id: id });

  await insertRows(client, 'tour_translations', translations.map(withTourId));
  await insertRows(client, 'tour_departures', departures.map(withTourId));

  const paths = await Promise.all(
    images.map((image) => uploadPhoto(client, image)),
  );
  await insertRows(
    client,
    'tour_images',
    paths.map((path, index) => ({ tour_id: id, path, sort_order: index })),
  );
}
