const monthYearFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "Jan 2025": the visible text. */
export function formatMonthYear(date: Date) {
  if (Number.isNaN(date.getTime())) return "";
  return monthYearFormatter.format(date);
}

/** "2025-01": for <time dateTime>. */
export function toMonthISO(date: Date) {
  return date.toISOString().slice(0, 7);
}
