import { describe, expect, it } from 'vitest';

import { bonusOffer } from '@/features/bonus/bonus-offer';
import { formatBonus } from '@/features/bonus/format-bonus';
import { maxSpendable, parseAmount } from '@/features/bonus/spend-limit';

describe('maxSpendable', () => {
  it('takes the rule share of the price when the balance is larger', () => {
    const input = { subtotalAzn: 200, maxSpendPercent: 50, balance: 500 };

    expect(maxSpendable(input)).toBe(100);
  });

  it('is cut by the balance', () => {
    const input = { subtotalAzn: 200, maxSpendPercent: 100, balance: 12.34 };

    expect(maxSpendable(input)).toBe(12.34);
  });

  it('cuts the share to qəpik like the database does', () => {
    const input = { subtotalAzn: 99.99, maxSpendPercent: 33.33, balance: 500 };

    // 99.99 * 33.33 / 100 = 33.3267
    expect(maxSpendable(input)).toBe(33.32);
  });

  it('is zero for a debt', () => {
    const input = { subtotalAzn: 200, maxSpendPercent: 100, balance: -5 };

    expect(maxSpendable(input)).toBe(0);
  });
});

describe('parseAmount', () => {
  it('reads dots and commas', () => {
    expect(parseAmount('12.5')).toBe(12.5);
    expect(parseAmount(' 12,50 ')).toBe(12.5);
    expect(parseAmount('120.50')).toBe(120.5);
    expect(parseAmount('1 120,50')).toBe(1120.5);
  });

  it('refuses text and fractions of a qəpik', () => {
    expect(parseAmount('abc')).toBeNull();
    expect(parseAmount('')).toBeNull();
    expect(parseAmount('1.234')).toBeNull();
  });
});

describe('bonusOffer', () => {
  const limits = { balance: 40, maxSpendPercent: 100 };
  const open = { status: 'new', subtotalAzn: 100, bonusApplied: 0 } as const;

  it('offers a form up to the balance', () => {
    expect(bonusOffer(open, limits)).toEqual({ kind: 'form', max: 40 });
  });

  it('offers nothing once bonus is applied, or for a finished order', () => {
    expect(bonusOffer({ ...open, bonusApplied: 10 }, limits)).toBeNull();
    expect(bonusOffer({ ...open, status: 'completed' }, limits)).toBeNull();
    expect(bonusOffer({ ...open, status: 'cancelled' }, limits)).toBeNull();
  });

  it('offers nothing without bonus', () => {
    expect(bonusOffer(open, { ...limits, balance: 0 })).toBeNull();
  });

  it('waits for the confirmation when the price is not in AZN yet', () => {
    const order = { ...open, subtotalAzn: null };

    expect(bonusOffer(order, limits)).toEqual({ kind: 'after-confirmation' });
  });
});

describe('formatBonus', () => {
  it('always shows two digits and the sign when asked', () => {
    expect(formatBonus(3, 'en')).toBe('3.00 AZN');
    expect(formatBonus(3, 'en', true)).toBe('+3.00 AZN');
    expect(formatBonus(-3.5, 'en', true)).toBe('-3.50 AZN');
  });
});
