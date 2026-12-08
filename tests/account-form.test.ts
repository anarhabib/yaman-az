import { describe, expect, it } from 'vitest';

import {
  checkEmail,
  checkPassword,
  checkProfile,
  readProfile,
} from '../src/features/auth/account-form';
import { toAccountError } from '../src/features/auth/auth-error';

function toForm(values: Record<string, string>): FormData {
  const form = new FormData();
  Object.entries(values).forEach(([name, value]) => form.set(name, value));

  return form;
}

describe('account form', () => {
  it('trims the fields and falls back to Azerbaijani', () => {
    const form = toForm({ fullName: '  Aysel  ', phone: ' ', locale: 'de' });

    expect(readProfile(form)).toEqual({
      fullName: 'Aysel',
      phone: '',
      locale: 'az',
    });
  });

  it('accepts a name without a phone', () => {
    expect(checkProfile({ fullName: 'Ali', phone: '' })).toEqual([]);
  });

  it('reports a short name and a bad phone together', () => {
    const errors = checkProfile({ fullName: 'A', phone: 'call me' });

    expect(errors).toEqual(['name', 'phone']);
  });

  it('checks the e-mail and the password length', () => {
    expect(checkEmail('ad@example.com')).toEqual([]);
    expect(checkEmail('ad@example')).toEqual(['email']);
    expect(checkPassword('1234567')).toEqual(['password']);
    expect(checkPassword('12345678')).toEqual([]);
    expect(checkPassword('x'.repeat(73))).toEqual(['password']);
  });

  it('never shows an unknown server error as it is', () => {
    expect(toAccountError({ code: 'invalid_credentials' })).toBe('credentials');
    expect(toAccountError({ code: 'something_new' })).toBe('failed');
  });
});
