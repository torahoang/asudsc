// Date formatting for event data. Event times are stored as ISO strings with an
// Arizona offset (-07:00); formatting always uses Arizona time so the output is
// the same on the server, in the browser, and in any build machine's timezone.

const TIME_ZONE = 'America/Phoenix';

function parts(iso: string, options: Intl.DateTimeFormatOptions) {
  const values: Partial<Record<Intl.DateTimeFormatPartTypes, string>> = {};
  for (const p of new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, ...options }).formatToParts(
    new Date(iso),
  )) {
    values[p.type] = p.value;
  }
  return values;
}

/** 1 → "1st", 2 → "2nd", 11 → "11th", 23 → "23rd". */
export function ordinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

/** "2026-02-26T18:30:00-07:00" → "Feb 26th, 2026" */
export function formatEventDate(iso: string): string {
  const p = parts(iso, { month: 'short', day: 'numeric', year: 'numeric' });
  return `${p.month} ${ordinal(Number(p.day))}, ${p.year}`;
}

/** "2026-11-14T09:00:00-07:00" → "11/14/26" */
export function formatShortDate(iso: string): string {
  const p = parts(iso, { month: 'numeric', day: 'numeric', year: '2-digit' });
  return `${p.month}/${p.day}/${p.year}`;
}

/** "2026-11-14T09:00:00-07:00" → "November 14, 2026" */
export function formatDateLong(iso: string): string {
  const p = parts(iso, { month: 'long', day: 'numeric', year: 'numeric' });
  return `${p.month} ${p.day}, ${p.year}`;
}

/** "2026-11-14T09:00:00-07:00" → "Saturday, November 14, 2026" */
export function formatDateWithWeekday(iso: string): string {
  const p = parts(iso, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  return `${p.weekday}, ${p.month} ${p.day}, ${p.year}`;
}

/** "2026-11-14T09:00:00-07:00" → "9:00 AM" */
export function formatTime(iso: string): string {
  const p = parts(iso, { hour: 'numeric', minute: '2-digit', hour12: true });
  return `${p.hour}:${p.minute} ${p.dayPeriod}`;
}

/** Start and optional end → "9:00 AM - 6:00 PM", or "9:00 AM" without an end. */
export function formatTimeRange(start: string, end?: string): string {
  return end ? `${formatTime(start)} - ${formatTime(end)}` : formatTime(start);
}

/** "2026-02-26T18:30:00-07:00" → "February 26, 2026 6:30 PM" */
export function formatLong(iso: string): string {
  const p = parts(iso, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${p.month} ${p.day}, ${p.year} ${p.hour}:${p.minute} ${p.dayPeriod}`;
}
