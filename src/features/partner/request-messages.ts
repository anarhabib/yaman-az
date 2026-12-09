// Keys under "scan", "request.errors" and "outcome" in partner.az.json.
export type LookupError = 'invalid' | 'notFound' | 'ownCode' | 'failed';

export type RequestError = 'amount' | 'notEnough' | 'notFound' | 'failed';

export type OutcomeKey =
  | 'confirmed'
  | 'wrongCode'
  | 'locked'
  | 'expired'
  | 'closed'
  | 'notShown'
  | 'notEnough'
  | 'invalidCode'
  | 'failed';

// What the database function says (confirm_redemption), as a text key.
export const outcomeKeys: Record<string, OutcomeKey> = {
  confirmed: 'confirmed',
  wrong_code: 'wrongCode',
  locked: 'locked',
  expired: 'expired',
  closed: 'closed',
  not_shown: 'notShown',
  not_enough: 'notEnough',
};

export const tokenPattern = /^[0-9a-f]{48}$/;
export const codePattern = /^[0-9]{6}$/;
