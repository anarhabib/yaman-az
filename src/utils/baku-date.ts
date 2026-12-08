const bakuFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Baku',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

// Returns YYYY-MM-DD, which sorts and compares correctly as text.
export function getBakuToday(now: Date = new Date()): string {
  return bakuFormatter.format(now);
}
