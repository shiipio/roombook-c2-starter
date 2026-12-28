/**
 * The current time, in one place so tests can set it, and a few helpers for days.
 *
 * Days are "YYYY-MM-DD" text and times are "HH:MM" text, in office local time,
 * so they compare and sort correctly as text ("09:30" < "10:00").
 */

let fixed: string | null = null;

/** Local office time, to the minute, for example "2027-01-11T08:30". */
export function now(): string {
  if (fixed) return fixed;
  const d = new Date();
  return `${dayOf(d)}T${two(d.getHours())}:${two(d.getMinutes())}`;
}

/** Today's date, for example "2027-01-11". */
export function today(): string {
  return now().slice(0, 10);
}

/** For tests only: pretend it is this time ("2027-01-11T08:30"), or null for the real time. */
export function setNow(value: string | null): void {
  fixed = value;
}

// ---------- days ----------

function two(n: number): string {
  return String(n).padStart(2, "0");
}

function dayOf(d: Date): string {
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

function toDate(day: string): Date {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date);
}

/** addDays("2027-01-29", 3) is "2027-02-01". */
export function addDays(day: string, days: number): string {
  const d = toDate(day);
  d.setDate(d.getDate() + days);
  return dayOf(d);
}

/** True on Saturday and Sunday. */
export function isWeekend(day: string): boolean {
  const weekday = toDate(day).getDay();
  return weekday === 0 || weekday === 6;
}

/** niceDay("2027-01-12") is "Tue 12 Jan 2027". */
export function niceDay(day: string): string {
  const d = toDate(day);
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()];
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()];
  return `${weekday} ${d.getDate()} ${month} ${d.getFullYear()}`;
}
