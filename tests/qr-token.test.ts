import { describe, expect, it } from 'vitest';

import { buildQrLink } from '../src/features/bonus/qr-link';
import { readQrToken } from '../src/features/partner/qr-token';

const token = 'a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718';

describe('QR code link', () => {
  it('puts the token in the code of the partner address', () => {
    expect(buildQrLink('https://yaman.az', token)).toBe(
      `https://yaman.az/partner?code=${token}`,
    );
  });

  it('is read back from the link a camera gives', () => {
    const link = buildQrLink('https://yaman.az', token);

    expect(readQrToken(link)).toBe(token);
  });

  it('still reads the bare token of the older codes', () => {
    expect(readQrToken(token)).toBe(token);
    expect(readQrToken(`  ${token.toUpperCase()}\n`)).toBe(token);
  });

  it('gives nothing for anything else', () => {
    expect(readQrToken('')).toBe('');
    expect(readQrToken('hello')).toBe('');
    expect(readQrToken('https://yaman.az/partner')).toBe('');
    expect(readQrToken(`https://yaman.az/partner?code=${token}0`)).toBe('');
    expect(readQrToken(`https://yaman.az/partner?code=${'z'.repeat(48)}`)).toBe(
      '',
    );
  });
});
