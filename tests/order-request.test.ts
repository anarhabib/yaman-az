import { describe, expect, it } from 'vitest';

import {
  checkOrder,
  readOrder,
  toOrderError,
} from '@/features/orders/order-request';

const valid = {
  idempotencyKey: '40000000-0000-0000-0000-000000000001',
  departureId: '30000000-0000-0000-0000-000000000001',
  persons: '2',
  contactName: ' Aysel ',
  phone: '+994 50 123 45 67',
  email: '',
};

function read(changes: Partial<typeof valid> = {}) {
  const form = new FormData();
  Object.entries({ ...valid, ...changes }).forEach(([name, value]) =>
    form.set(name, value),
  );

  return readOrder(form);
}

describe('order form', () => {
  it('accepts an order without an email address', () => {
    const order = read();

    expect(order.contactName).toBe('Aysel');
    expect(checkOrder(order)).toEqual([]);
  });

  it('accepts an email address in place of a phone number', () => {
    const order = read({ phone: '', email: 'aysel@example.com' });

    expect(checkOrder(order)).toEqual([]);
  });

  it('requires a phone number or an email address', () => {
    expect(checkOrder(read({ phone: '' }))).toEqual(['contact']);
  });
});

describe('order checks', () => {
  it('rejects a malformed phone number', () => {
    expect(checkOrder(read({ phone: '12' }))).toEqual(['phone']);
  });

  it.each(['0', '31', '2.5', 'two'])('rejects %s persons', (persons) => {
    expect(checkOrder(read({ persons }))).toEqual(['persons']);
  });

  it('reports every wrong field', () => {
    const order = read({ contactName: 'A', email: 'a@b', departureId: '1' });

    expect(checkOrder(order)).toEqual(['name', 'email', 'departure']);
  });

  it('drops a request key that is not a uuid', () => {
    expect(read({ idempotencyKey: 'x' }).idempotencyKey).toBe('');
  });

  it('names the database refusals', () => {
    expect(toOrderError('YM001')).toBe('tooMany');
    expect(toOrderError('YM002')).toBe('departure');
    expect(toOrderError('23514')).toBe('failed');
  });
});
