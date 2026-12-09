import { headers } from 'next/headers';

// The address the visitor used (https://example.com), so a link made on the
// server points to the same site, whatever the domain is.
export async function readRequestOrigin() {
  const list = await headers();
  const host = list.get('x-forwarded-host') ?? list.get('host') ?? 'localhost';
  const isLocal = /^(localhost|127\.0\.0\.1)(:|$)/.test(host);
  const protocol =
    list.get('x-forwarded-proto') ?? (isLocal ? 'http' : 'https');

  return `${protocol}://${host}`;
}
