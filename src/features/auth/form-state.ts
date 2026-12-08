import type { AccountError } from './account-form';

// Keys under "account.notices" in the message files.
export type AccountNotice =
  'confirmationSent' | 'resetSent' | 'passwordChanged' | 'profileSaved';

export type AccountState = { errors: AccountError[]; notice?: AccountNotice };

export type AccountAction = (
  state: AccountState,
  form: FormData,
) => Promise<AccountState>;

export function failed(...errors: AccountError[]): AccountState {
  return { errors };
}

export function succeeded(notice: AccountNotice): AccountState {
  return { errors: [], notice };
}
