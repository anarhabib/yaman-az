import { adminText } from '../admin-text';

const messages: Record<string, string> = {
  '23505': adminText.errors.duplicateSlug,
  '23503': adminText.errors.linked,
  '23514': adminText.errors.constraint,
  '42501': adminText.errors.forbidden,
};

export function describeDbError(error: { code?: string; message: string }) {
  const fallback = adminText.errors.notSaved.replace('{reason}', error.message);

  return messages[error.code ?? ''] ?? fallback;
}
