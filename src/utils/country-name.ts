export function getCountryName(code: string, locale: string): string {
  const names = new Intl.DisplayNames([locale], { type: 'region' });

  return names.of(code) ?? code;
}
