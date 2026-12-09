import { parseAmount } from '@/features/bonus/spend-limit';

import type { AdminText } from '../admin-text';
import { type ParseResult, toResult } from './parse-result';
import { readText } from './read-form';

const partnerTypes = ['hotel', 'restaurant', 'shop'] as const;

export type PartnerType = (typeof partnerTypes)[number];

export type PartnerInput = {
  name: string;
  type: PartnerType;
  reimbursement_percent: number;
  is_active: boolean;
};

const maxNameLength = 80;

function isPartnerType(value: string): value is PartnerType {
  return (partnerTypes as readonly string[]).includes(value);
}

export function parsePartner(
  form: FormData,
  adminText: AdminText,
): ParseResult<PartnerInput> {
  const name = readText(form, 'name');
  const type = readText(form, 'type');
  const percent = parseAmount(readText(form, 'percent'));
  const isValid =
    name !== '' &&
    name.length <= maxNameLength &&
    isPartnerType(type) &&
    percent !== null &&
    percent >= 0 &&
    percent <= 100;

  return toResult(
    {
      name,
      type: isPartnerType(type) ? type : 'hotel',
      reimbursement_percent: percent ?? 0,
      is_active: form.get('isActive') === 'on',
    },
    isValid ? [] : [adminText.partners.invalid],
  );
}

export function parseWorkerEmail(form: FormData) {
  return readText(form, 'email');
}

export { partnerTypes };
