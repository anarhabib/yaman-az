import { type Locale, locales } from '@/types/tour';

// Keys under "account.errors" in the message files.
export type AccountError =
  | 'name'
  | 'phone'
  | 'email'
  | 'password'
  | 'credentials'
  | 'unconfirmed'
  | 'samePassword'
  | 'link'
  | 'tooMany'
  | 'failed';

export type Profile = { fullName: string; phone: string; locale: Locale };

export const passwordLength = { min: 8, max: 72 };

// The database has the same two limits.
export const nameLength = { min: 2, max: 80 };
const phonePattern = /^\+?[0-9 ()-]{7,20}$/;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function readField(form: FormData, name: string): string {
  return String(form.get(name) ?? '').trim();
}

export function readProfile(form: FormData): Profile {
  const requested = readField(form, 'locale');

  return {
    fullName: readField(form, 'fullName'),
    phone: readField(form, 'phone'),
    locale: locales.find((locale) => locale === requested) ?? 'az',
  };
}

type Person = Pick<Profile, 'fullName' | 'phone'>;

export function checkProfile({ fullName, phone }: Person): AccountError[] {
  const errors: AccountError[] = [];
  const { min, max } = nameLength;

  if (fullName.length < min || fullName.length > max) errors.push('name');
  if (phone && !phonePattern.test(phone)) errors.push('phone');

  return errors;
}

export function checkEmail(email: string): AccountError[] {
  return emailPattern.test(email) ? [] : ['email'];
}

export function checkPassword(password: string): AccountError[] {
  const { min, max } = passwordLength;
  const isValid = password.length >= min && password.length <= max;

  return isValid ? [] : ['password'];
}
