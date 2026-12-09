import { parseAmount } from '@/features/bonus/spend-limit';

import type { AdminText } from '../admin-text';
import { type ParseResult, toResult } from './parse-result';
import { readText } from './read-form';

function inRange(value: number | null, min: number, max: number) {
  return value !== null && value >= min && value <= max;
}

export type RuleInput = {
  earn_percent: number;
  max_spend_percent: number;
  valid_months: number;
};

export function parseRule(
  form: FormData,
  adminText: AdminText,
): ParseResult<RuleInput> {
  const earn = parseAmount(readText(form, 'earnPercent'));
  const spend = parseAmount(readText(form, 'maxSpendPercent'));
  const months = parseAmount(readText(form, 'validMonths'));
  const isValid =
    inRange(earn, 0, 100) &&
    inRange(spend, 0, 100) &&
    inRange(months, 1, 120) &&
    Number.isInteger(months);

  return toResult(
    {
      earn_percent: earn ?? 0,
      max_spend_percent: spend ?? 0,
      valid_months: months ?? 0,
    },
    isValid ? [] : [adminText.bonus.rules.invalid],
  );
}

export type AdjustmentInput = {
  amount: number;
  reason: string;
  requestKey: string;
};

const minReasonLength = 3;

export function parseAdjustment(
  form: FormData,
  adminText: AdminText,
): ParseResult<AdjustmentInput> {
  const text = adminText.bonus;

  const amount = parseAmount(readText(form, 'amount'));
  const reason = readText(form, 'reason');
  const requestKey = readText(form, 'requestKey');
  const errors = [
    ...(amount === null || amount === 0 ? [text.adjust.amountInvalid] : []),
    ...(reason.length < minReasonLength ? [text.adjust.reasonRequired] : []),
    // Only missing when the form was sent before its script had loaded.
    ...(requestKey ? [] : [text.adjust.reload]),
  ];

  return toResult({ amount: amount ?? 0, reason, requestKey }, errors);
}

// The amount of bonus to spend on an order, or null when it is not money.
export function parseOrderBonus(form: FormData) {
  const amount = parseAmount(readText(form, 'amount'));

  return amount !== null && amount > 0 ? amount : null;
}
