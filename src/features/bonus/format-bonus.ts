// Bonus is always in AZN with two digits, as the database keeps it.
export function formatBonus(amount: number, locale: string, signed = false) {
  const value = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: signed ? 'exceptZero' : 'auto',
  }).format(amount);

  return `${value} AZN`;
}
