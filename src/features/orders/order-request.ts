import {
  checkEmail,
  checkProfile,
  readField,
} from '@/features/auth/account-form';

// Keys under "form.errors" in the message files.
export type OrderError =
  | 'name'
  | 'phone'
  | 'email'
  | 'contact'
  | 'persons'
  | 'departure'
  | 'tooMany'
  | 'failed';

export type OrderState = {
  errors: OrderError[];
  sent?: { isSignedIn: boolean };
};

export type OrderRequest = {
  idempotencyKey: string;
  departureId: string;
  persons: number;
  contactName: string;
  phone: string;
  email: string;
};

// The database has the same limits.
export const personsRange = { min: 1, max: 30 };
export const emailMaxLength = 254;

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function readOrder(form: FormData): OrderRequest {
  const key = readField(form, 'idempotencyKey');

  return {
    idempotencyKey: uuidPattern.test(key) ? key : '',
    departureId: readField(form, 'departureId'),
    persons: Number(readField(form, 'persons')),
    contactName: readField(form, 'contactName'),
    phone: readField(form, 'phone'),
    email: readField(form, 'email'),
  };
}

function checkContact(order: OrderRequest): OrderError[] {
  const { contactName, phone, email } = order;
  const invalid = checkProfile({ fullName: contactName, phone });
  const errors: OrderError[] = [];

  if (invalid.includes('name')) errors.push('name');
  if (invalid.includes('phone')) errors.push('phone');

  const isBadEmail =
    email.length > emailMaxLength || checkEmail(email).length > 0;
  if (email && isBadEmail) errors.push('email');
  // Either one will do, but the manager needs a way to answer.
  if (!phone && !email) errors.push('contact');

  return errors;
}

export function checkOrder(order: OrderRequest): OrderError[] {
  const { min, max } = personsRange;
  const { persons, departureId } = order;
  const errors = checkContact(order);

  if (!Number.isInteger(persons) || persons < min || persons > max) {
    errors.push('persons');
  }
  if (!uuidPattern.test(departureId)) errors.push('departure');

  return errors;
}

// Codes raised by the create_order database function.
const databaseErrors: Record<string, OrderError> = {
  YM001: 'tooMany',
  YM002: 'departure',
};

export function toOrderError(code: string): OrderError {
  return databaseErrors[code] ?? 'failed';
}
