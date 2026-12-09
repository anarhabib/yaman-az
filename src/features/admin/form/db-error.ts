import type { AdminText } from '../admin-text';
import { getAdminText } from '../admin-text.server';

function listMessages(adminText: AdminText): Record<string, string> {
  return {
    '23505': adminText.errors.duplicateSlug,
    '23503': adminText.errors.linked,
    '23514': adminText.errors.constraint,
    '42501': adminText.errors.forbidden,
    YM003: adminText.errors.orderChanged,
    YM004: adminText.errors.rateRequired,
    YM005: adminText.errors.notAllowed,
    YM006: adminText.errors.notEnoughBonus,
    YM007: adminText.errors.customerMissing,
  };
}

export async function describeDbError(error: {
  code?: string;
  message: string;
}) {
  const adminText = await getAdminText();

  // Raised when saving drops such a departure, or when the tour is deleted.
  if (error.message.includes('orders_departure_id_fkey')) {
    return adminText.errors.departureHasOrders;
  }

  const fallback = adminText.errors.notSaved.replace('{reason}', error.message);

  return listMessages(adminText)[error.code ?? ''] ?? fallback;
}
