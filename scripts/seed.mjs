import { readFile } from 'node:fs/promises';

import { assertOk, createAdminClient } from './admin-client.mjs';
import { seedNews, seedInfo } from './seed-content.mjs';
import { seedTour } from './seed-tour.mjs';

const client = createAdminClient();

async function readSeed(name) {
  const file = new URL(`../supabase/seed-data/${name}.json`, import.meta.url);

  return JSON.parse(await readFile(file, 'utf8'));
}

// Safe to run twice: it does nothing once tours exist.
async function main() {
  const existing = await client
    .from('tours')
    .select('id', { count: 'exact', head: true });
  assertOk(existing, 'count tours');
  if (existing.count > 0) return console.log('Already seeded, skipping.');

  for (const tour of await readSeed('tours')) await seedTour(client, tour);
  await seedNews(client, await readSeed('news'));
  await seedInfo(client, await readSeed('info'));
  console.log('Sample data loaded.');
}

await main();
