// Money is counted in qəpik (whole numbers) so that 0.1 + 0.2 cannot drift.
function toCents(amount: number) {
  return Math.round(amount * 100);
}

type SpendInput = {
  subtotalAzn: number;
  maxSpendPercent: number;
  balance: number;
};

// The most bonus an order can take: the rule's share of the price, cut to
// qəpik the same way the database does, and never more than the balance.
export function maxSpendable(input: SpendInput) {
  const shareCents = Math.floor(
    (toCents(input.subtotalAzn) * toCents(input.maxSpendPercent)) / 10000,
  );
  const balanceCents = Math.max(0, toCents(input.balance));

  return Math.min(shareCents, balanceCents) / 100;
}

// Reads what a person typed: "12,5" and "12.50" are both fine.
export function parseAmount(text: string) {
  const clean = text.replace(/\s/g, '').replace(',', '.');
  const amount = Number(clean);
  const isMoney =
    clean !== '' && Number.isFinite(amount) && toCents(amount) / 100 === amount;

  return isMoney ? amount : null;
}
