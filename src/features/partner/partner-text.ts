import { useMessages } from 'next-intl';

import type partnerAz from '../../../messages/partner.az.json';

// The texts of the partner panel in the language the worker chose.
export type PartnerText = typeof partnerAz;

// For components, server and client alike.
export function usePartnerText() {
  return useMessages().partner as unknown as PartnerText;
}
