/**
 * Check-in and release of unused bookings (epic E02).
 *
 * - Check-in is open from 5 minutes before the start to 10 minutes after it.
 *   For a booking that starts at 08:00, when the office opens, it stays open until 08:15.
 * - The booker or the host can check in.
 * - A booking nobody checks in is released when check-in closes, and its time is free again.
 * - Bookings of 4 hours or more (interview and training days) are never released.
 *
 * Release happens when anyone opens a page (releaseNoShows), so no background job is needed.
 * Moments are "YYYY-MM-DDTHH:MM" text, like clock.now().
 */
import { addDays } from "./clock.ts";
import { BookingError, OPENING, clockTime, minutes } from "./booking.ts";
import type { Booking, Conn, User } from "./db.ts";

export const OPENS_BEFORE = 5; // minutes
export const CLOSES_AFTER = 10; // minutes
export const FIRST_MEETING_CLOSES = "08:15";
export const ALL_DAY = 4 * 60; // minutes

export type Status = "booked" | "checked in" | "released" | "cancelled";

export function isAllDay(booking: Booking): boolean {
  return minutes(booking.end_time) - minutes(booking.start_time) >= ALL_DAY;
}

/** When check-in opens and when it closes. */
export function window(booking: Booking): [opens: string, closes: string] {
  const start = minutes(booking.start_time);
  const closes = booking.start_time === OPENING ? FIRST_MEETING_CLOSES : clockTime(start + CLOSES_AFTER);
  return [`${booking.day}T${clockTime(start - OPENS_BEFORE)}`, `${booking.day}T${closes}`];
}

export function status(booking: Booking): Status {
  if (booking.cancelled) return "cancelled";
  if (booking.released_at) return "released";
  if (booking.checked_in_at) return "checked in";
  return "booked";
}

export function canCheckIn(booking: Booking, now: string): boolean {
  const [opens, closes] = window(booking);
  return status(booking) === "booked" && opens <= now && now <= closes;
}

export function checkIn(conn: Conn, bookingId: number, user: User, now: string): void {
  const booking = conn.prepare("SELECT * FROM bookings WHERE id = ?").get(bookingId) as Booking | undefined;
  if (booking === undefined || booking.cancelled) {
    throw new BookingError("That booking does not exist or was cancelled.");
  }
  if (user.id !== booking.user_id && user.id !== booking.host_id) {
    throw new BookingError("Only the person who booked the room, or the person it is for, can check in.");
  }
  if (booking.released_at) {
    throw new BookingError("This booking was released because nobody checked in in time.");
  }
  if (booking.checked_in_at) return;
  const [opens, closes] = window(booking);
  if (now < opens) throw new BookingError(`Check-in opens at ${opens.slice(11)}.`);
  if (now > closes) throw new BookingError(`Check-in closed at ${closes.slice(11)}.`);
  conn.prepare("UPDATE bookings SET checked_in_at = ? WHERE id = ?").run(now, bookingId);
}

/** Release every booking whose check-in has closed with nobody checked in. */
export function releaseNoShows(conn: Conn, now: string): number {
  const rows = conn
    .prepare(
      `SELECT * FROM bookings
       WHERE cancelled = 0 AND checked_in_at IS NULL AND released_at IS NULL AND day <= ?`,
    )
    .all(now.slice(0, 10)) as unknown as Booking[];
  let released = 0;
  for (const booking of rows) {
    const [, closes] = window(booking);
    if (isAllDay(booking) || now <= closes) continue;
    const releasedAt = `${booking.day}T${clockTime(minutes(closes.slice(11)) + 1)}`;
    conn.prepare("UPDATE bookings SET released_at = ? WHERE id = ?").run(releasedAt, booking.id);
    released++;
  }
  return released;
}

export interface Counts {
  no_shows: number;
  checked_in: number;
}

/** S2.4: per room id, bookings released and checked in over the last 28 days. */
export function roomCounts(conn: Conn, today: string, days = 28): Map<number, Counts> {
  const rows = conn
    .prepare(
      `SELECT room_id,
              SUM(released_at IS NOT NULL) AS no_shows,
              SUM(checked_in_at IS NOT NULL) AS checked_in
       FROM bookings WHERE cancelled = 0 AND day BETWEEN ? AND ?
       GROUP BY room_id`,
    )
    .all(addDays(today, -(days - 1)), today) as unknown as (Counts & { room_id: number })[];
  return new Map(rows.map((r) => [r.room_id, { no_shows: r.no_shows, checked_in: r.checked_in }]));
}
