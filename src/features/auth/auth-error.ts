import type { AccountError } from './account-form';

// Supabase answers in English, so its codes are mapped to our own texts.
const byCode: Record<string, AccountError> = {
  invalid_credentials: 'credentials',
  email_not_confirmed: 'unconfirmed',
  weak_password: 'password',
  same_password: 'samePassword',
  email_address_invalid: 'email',
  otp_expired: 'link',
  over_request_rate_limit: 'tooMany',
  over_email_send_rate_limit: 'tooMany',
};

export function toAccountError(error: { code?: string }): AccountError {
  return byCode[error.code ?? ''] ?? 'failed';
}
