// What the customer's QR code holds: a link a phone camera can open. The
// token is the only thing in it that belongs to the customer.
export function buildQrLink(origin: string, token: string) {
  return `${origin}/partner?code=${token}`;
}
