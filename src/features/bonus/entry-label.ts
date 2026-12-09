import type { BonusEntry } from './bonus-repository';

// The key of the text that names an entry. A spend at a partner reads
// differently from a spend on an order.
export function entryLabelKey(entry: BonusEntry) {
  return entry.type === 'spend' && entry.redemptionId
    ? 'spendAtPartner'
    : entry.type;
}
