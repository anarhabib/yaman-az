import { randomUUID } from 'node:crypto';

import { assertOk } from '../../../scripts/admin-client.mjs';
import { formatBonus } from '../../../src/features/bonus/format-bonus';
import { createBookableTour, createBuyer } from './order-steps';
import { database, type TestUser } from './test-users';

// The admin panel and the cabinet both show bonus in Azerbaijani.
export function money(amount: number, signed = false) {
  return formatBonus(amount, 'az', signed);
}

// The cabinet says "{amount}" where the number goes.
export function fill(template: string, amount: number) {
  return template.replace('{amount}', money(amount));
}

export async function giveBonus(
  admin: TestUser,
  customer: TestUser,
  amount: number,
  reason: string,
) {
  assertOk(
    await database.rpc('adjust_bonus', {
      target_user: customer.id,
      actor: admin.id,
      amount,
      reason,
      request_key: randomUUID(),
    }),
    'give bonus',
  );
}

// A bonus entry stays for good, and so do the order and tour behind it, so
// the tour is hidden once the test is over.
export async function hideTour(tourId: string) {
  assertOk(
    await database.from('tours').update({ status: 'draft' }).eq('id', tourId),
    'hide tour',
  );
}

export async function createOrderFor(customer: TestUser, currency = 'AZN') {
  const tour = await createBookableTour(`bonus-${randomUUID()}`, currency);
  assertOk(
    await database.rpc('create_order', {
      payload: {
        idempotency_key: randomUUID(),
        departure_id: tour.departureId,
        persons: 1,
        contact_name: 'Bonus buyer',
        // The limit is five orders an hour from one phone number.
        phone: createBuyer().phone,
        customer_id: customer.id,
        client_hash: randomUUID(),
      },
    }),
    'create order',
  );

  return tour;
}

export async function readQrToken(customer: TestUser) {
  const found = await database
    .from('customer_qr')
    .select('token')
    .eq('user_id', customer.id)
    .single();

  return assertOk(found, 'read qr').token as string;
}
