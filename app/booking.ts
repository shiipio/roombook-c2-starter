/**
 * Booking rules.
 *
 * R1  No double booking: two bookings for the same room must not overlap.
 *     A booking that ends at 11:00 and one that starts at 11:00 do not overlap.
 * R2  Valid times only: start before end, 15-minute steps, within opening hours,
 *     not in the past.
 * R3  Capacity: show each room's capacity and equipment when searching, and
 *     filter by number of people and equipment (epic E01).
 * Check-in and release of unused bookings (epic E02) are in checkin.ts.
 */
import { addDays } from "./clock.ts";
import type { Booking, BookingRow, Conn, Room, User } from "./db.ts";

export const OPENING = "08:00";
export const CLOSING = "21:00";
export const STEP_MINUTES = 15;
export const MAX_TITLE = 80;
export const EQUIPMENT = ["screen", "video", "whiteboard"];

/** A booking broke a rule. The message is shown to the user. */
export class BookingError extends Error {
  name = "BookingError";
}

// ---------- times ----------

/** "10:15" is 615 minutes after midnight. */
export function minutes(time: string): number {
  return Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
}

/** 615 minutes after midnight is "10:15". */
export function clockTime(total: number): string {
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

/** Every bookable time in 15-minute steps, from opening to closing. */
export function timeSlots(): string[] {
  const slots: string[] = [];
  for (let t = minutes(OPENING); t <= minutes(CLOSING); t += STEP_MINUTES) slots.push(clockTime(t));
  return slots;
}

export function parseDay(text: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(text) && addDays(text, 0) === text) return text;
  throw new BookingError("Please choose a valid date.");
}

export function parseTime(text: string): string {
  if (/^([01]\d|2[0-3]):[0-5]\d$/.test(text)) return text;
  throw new BookingError("Please choose a valid time.");
}

/** R2, the parts that do not depend on today's date. */
export function checkTimes(start: string, end: string): void {
  if (start >= end) {
    throw new BookingError("The end time must be after the start time.");
  }
  if (minutes(start) % STEP_MINUTES || minutes(end) % STEP_MINUTES) {
    throw new BookingError("Times must be in 15-minute steps, for example 09:00 or 09:15.");
  }
  if (start < OPENING || end > CLOSING) {
    throw new BookingError(`Rooms can be booked between ${OPENING} and ${CLOSING}.`);
  }
}

export function checkNotPast(day: string, start: string, now: string): void {
  if (`${day}T${start}` < now) {
    throw new BookingError("That time has already passed. Please choose a later time.");
  }
}

/** R1: true if the two time ranges share at least one minute. */
export function overlaps(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

// ---------- reading ----------

export function getRoom(conn: Conn, roomId: number): Room | undefined {
  return conn.prepare("SELECT * FROM rooms WHERE id = ?").get(roomId) as Room | undefined;
}

export function listRooms(conn: Conn): Room[] {
  return conn.prepare("SELECT * FROM rooms ORDER BY name").all() as unknown as Room[];
}

export function listUsers(conn: Conn): User[] {
  return conn.prepare("SELECT * FROM users ORDER BY name").all() as unknown as User[];
}

export function getUser(conn: Conn, userId: number): User | undefined {
  return conn.prepare("SELECT * FROM users WHERE id = ?").get(userId) as User | undefined;
}

export function equipmentOf(room: Room): string[] {
  return room.equipment.split(",").filter((item) => item);
}

/** Bookings that block the room: not cancelled and not released. */
export function activeBookings(conn: Conn, roomId: number, day: string): Booking[] {
  return conn
    .prepare(
      `SELECT * FROM bookings
       WHERE room_id = ? AND day = ? AND cancelled = 0 AND released_at IS NULL`,
    )
    .all(roomId, day) as unknown as Booking[];
}

/** The first booking in this room that overlaps the given time, or undefined. */
export function findClash(conn: Conn, roomId: number, day: string, start: string, end: string): Booking | undefined {
  return activeBookings(conn, roomId, day).find((b) => overlaps(start, end, b.start_time, b.end_time));
}

/**
 * E01: the room seats enough people and has every item asked for.
 *
 * A room whose capacity is not set is kept, and the page marks it "Not set".
 */
export function roomFits(room: Room, minPeople: number | undefined, equipment: string[]): boolean {
  if (minPeople && room.capacity !== null && room.capacity < minPeople) return false;
  return equipment.every((item) => equipmentOf(room).includes(item));
}

/** Rooms that fit and have no booking overlapping the given time. */
export function freeRooms(
  conn: Conn, day: string, start: string, end: string,
  minPeople?: number, equipment: string[] = [],
): Room[] {
  return listRooms(conn).filter(
    (room) => roomFits(room, minPeople, equipment) && findClash(conn, room.id, day, start, end) === undefined,
  );
}

export interface Alternative {
  room: Room;
  start: string;
  end: string;
}

/** S1.4: rooms that fit, free for the same length of time at the nearest times that day. */
export function nearestAlternatives(
  conn: Conn, day: string, start: string, end: string,
  minPeople: number | undefined, equipment: string[], now: string, limit = 3,
): Alternative[] {
  const length = minutes(end) - minutes(start);
  const found: { distance: number; alternative: Alternative }[] = [];
  for (const slot of timeSlots()) {
    const finish = minutes(slot) + length;
    if (slot === start || finish > minutes(CLOSING)) continue;
    if (`${day}T${slot}` < now) continue;
    for (const room of freeRooms(conn, day, slot, clockTime(finish), minPeople, equipment)) {
      found.push({
        distance: Math.abs(minutes(slot) - minutes(start)),
        alternative: { room, start: slot, end: clockTime(finish) },
      });
    }
  }
  found.sort((a, b) =>
    a.distance - b.distance ||
    a.alternative.start.localeCompare(b.alternative.start) ||
    a.alternative.room.name.localeCompare(b.alternative.room.name));
  return found.slice(0, limit).map((f) => f.alternative);
}

const BOOKING_COLUMNS = "b.*, r.name AS room_name, u.name AS user_name, h.name AS host_name";
const BOOKING_JOINS = `FROM bookings b JOIN rooms r ON r.id = b.room_id
                       JOIN users u ON u.id = b.user_id LEFT JOIN users h ON h.id = b.host_id`;

/** Bookings I made, and bookings someone else made for me (E02 hosts). */
export function bookingsForUser(conn: Conn, userId: number, today: string): BookingRow[] {
  return conn
    .prepare(
      `SELECT ${BOOKING_COLUMNS} ${BOOKING_JOINS}
       WHERE (b.user_id = ? OR b.host_id = ?) AND b.cancelled = 0 AND b.day >= ?
       ORDER BY b.day, b.start_time`,
    )
    .all(userId, userId, today) as unknown as BookingRow[];
}

export function bookingsForDay(conn: Conn, day: string): BookingRow[] {
  return conn
    .prepare(
      `SELECT ${BOOKING_COLUMNS} ${BOOKING_JOINS}
       WHERE b.day = ? AND b.cancelled = 0
       ORDER BY r.name, b.start_time`,
    )
    .all(day) as unknown as BookingRow[];
}

// ---------- changing ----------

export function createBooking(
  conn: Conn, roomId: number, userId: number, title: string,
  day: string, start: string, end: string, now: string,
  hostId: number | null = null,
): number {
  title = title.trim();
  if (!title) {
    throw new BookingError("Please give the meeting a title.");
  }
  if (title.length > MAX_TITLE) {
    throw new BookingError(`Please keep the title to ${MAX_TITLE} characters or fewer.`);
  }
  const room = getRoom(conn, roomId);
  if (room === undefined) {
    throw new BookingError("That room does not exist.");
  }
  if (hostId === userId) hostId = null;
  if (hostId !== null && getUser(conn, hostId) === undefined) {
    throw new BookingError("Please choose who the booking is for from the list.");
  }
  checkTimes(start, end);
  checkNotPast(day, start, now);
  const clash = findClash(conn, roomId, day, start, end);
  if (clash !== undefined) {
    throw new BookingError(
      `${room.name} is already booked from ${clash.start_time} to ${clash.end_time}. ` +
        "Please choose another time or room.",
    );
  }
  const result = conn
    .prepare(
      `INSERT INTO bookings (room_id, user_id, host_id, title, day, start_time, end_time, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(roomId, userId, hostId, title, day, start, end, now);
  return Number(result.lastInsertRowid);
}

/** Staff can cancel their own bookings. Room admins can cancel any booking. */
export function cancelBooking(conn: Conn, bookingId: number, user: User): void {
  const booking = conn.prepare("SELECT * FROM bookings WHERE id = ?").get(bookingId) as Booking | undefined;
  if (booking === undefined || booking.cancelled) {
    throw new BookingError("That booking does not exist or is already cancelled.");
  }
  if (booking.released_at) {
    throw new BookingError("That booking was released, so there is nothing to cancel.");
  }
  if (booking.user_id !== user.id && user.role !== "room_admin") {
    throw new BookingError("You can only cancel your own bookings.");
  }
  conn.prepare("UPDATE bookings SET cancelled = 1 WHERE id = ?").run(bookingId);
}
