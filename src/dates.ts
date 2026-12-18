/** Return a new date `n` days after `date` (UTC calendar days). `n` may be negative. */
export function addDays(date: Date, n: number): Date {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  const day = date.getUTCDate() + n;
  // Date.UTC normalizes out-of-range days (month lengths, negative offsets).
  return new Date(Date.UTC(year, month, day));
}
