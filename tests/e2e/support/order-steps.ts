import { randomInt, randomUUID } from 'node:crypto';

import { expect, type Page } from '@playwright/test';

import az from '../../../messages/az.json';
import { assertOk } from '../../../scripts/admin-client.mjs';
import { database } from './test-users';

export function createBuyer() {
  return {
    name: `Test buyer ${randomUUID().slice(0, 8)}`,
    phone: `+99450${randomInt(1_000_000, 9_999_999)}`,
    email: '',
  };
}

export async function submitOrder(
  page: Page,
  buyer: ReturnType<typeof createBuyer>,
) {
  await page.getByLabel(az.form.name).fill(buyer.name);
  await page.getByLabel(az.form.phone).fill(buyer.phone);
  await page.getByLabel(az.form.email).fill(buyer.email);
  await page.getByRole('button', { name: az.form.submit }).click();
  await expect(page.getByText(az.form.sentTitle)).toBeVisible();
}

export async function findOrders(column: string, value: string) {
  const found = await database.from('orders').select('*').eq(column, value);

  return assertOk(found, 'find orders');
}

export async function removeOrders(column: string, value: string) {
  assertOk(
    await database.from('orders').delete().eq(column, value),
    'remove orders',
  );
}

async function insertDeparture(tourId: string, currency: string) {
  const nextYear = new Date().getFullYear() + 1;
  const departure = await database
    .from('tour_departures')
    .insert({
      tour_id: tourId,
      start_date: `${nextYear}-06-10`,
      end_date: `${nextYear}-06-15`,
      price: 450,
      currency,
    })
    .select('id')
    .single();

  return assertOk(departure, 'insert departure').id as string;
}

// A published tour of its own, so that no other test depends on it.
export async function createBookableTour(slug: string, currency = 'AZN') {
  const tour = await database
    .from('tours')
    .insert({
      slug,
      country_code: 'FR',
      hotel_name: 'Test Hotel',
      hotel_stars: 4,
      status: 'published',
    })
    .select('id')
    .single();
  const tourId = assertOk(tour, 'insert tour').id as string;
  const title = { tour_id: tourId, locale: 'az', title: slug };
  assertOk(
    await database.from('tour_translations').insert(title),
    'insert title',
  );

  return { tourId, departureId: await insertDeparture(tourId, currency) };
}

export function sendOrder(departureId: string, key: string, name: string) {
  return database.rpc('create_order', {
    payload: {
      idempotency_key: key,
      departure_id: departureId,
      persons: 1,
      contact_name: name,
      phone: createBuyer().phone,
      client_hash: key,
    },
  });
}
