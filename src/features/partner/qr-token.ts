import { tokenPattern } from './request-messages';

// The QR code holds a link to the partner panel with the token in "code"; the
// codes made before that held the bare token. Both are read, and anything
// else gives an empty text.
export function readQrToken(text: string): string {
  const clean = text.trim().toLowerCase();
  if (tokenPattern.test(clean)) return clean;

  try {
    const code = new URL(text.trim()).searchParams.get('code') ?? '';

    return tokenPattern.test(code.toLowerCase()) ? code.toLowerCase() : '';
  } catch {
    return '';
  }
}
