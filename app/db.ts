/**
 * The SQLite database: tables, connection and demo data.
 *
 * The database file lives in data/roombook.db (set ROOMBOOK_DB to use another file).
 * It is demo data only: if the tables change, the file is rebuilt from seed.ts.
 * SQLite is built into Node.js (node:sqlite), so there is nothing to install.
 */
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { clockTime, minutes } from "./booking.ts";
import * as clock from "./clock.ts";
import * as seed from "./seed.ts";

export const SCHEMA_VERSION = 2;
const DEFAULT_DB = join(import.meta.dirname, "..", "data", "roombook.db");

const SCHEMA = `
CREATE TABLE rooms (
    id          INTEGER PRIMARY KEY,
    name        TEXT NOT NULL UNIQUE,
    capacity    INTEGER,                 -- number of people; NULL = not set yet
    equipment   TEXT NOT NULL DEFAULT '', -- comma-separated: screen, video, whiteboard
    description TEXT NOT NULL DEFAULT ''
);
CREATE TABLE users (
    id        INTEGER PRIMARY KEY,
    name      TEXT NOT NULL,
    job_title TEXT NOT NULL,
    role      TEXT NOT NULL CHECK (role IN ('staff', 'room_admin'))
);
CREATE TABLE bookings (
    id         INTEGER PRIMARY KEY,
    room_id    INTEGER NOT NULL REFERENCES rooms(id),
    user_id    INTEGER NOT NULL REFERENCES users(id),   -- the booker
    host_id    INTEGER REFERENCES users(id),            -- who it is for; NULL = the booker
    title      TEXT NOT NULL,
    day        TEXT NOT NULL,            -- YYYY-MM-DD
    start_time TEXT NOT NULL,            -- HH:MM
    end_time   TEXT NOT NULL,            -- HH:MM
    created_at TEXT NOT NULL,
    cancelled  INTEGER NOT NULL DEFAULT 0,
    checked_in_at TEXT,                  -- YYYY-MM-DDTHH:MM, NULL = not checked in
    released_at   TEXT                   -- YYYY-MM-DDTHH:MM, NULL = not released
);
`;

// One row of each table, as the code sees it.
export type Conn = DatabaseSync;

export interface Room {
  id: number;
  name: string;
  capacity: number | null;
  equipment: string;
  description: string;
}

export interface User {
  id: number;
  name: string;
  job_title: string;
  role: "staff" | "room_admin";
}

export interface Booking {
  id: number;
  room_id: number;
  user_id: number; // the booker
  host_id: number | null; // who it is for; null = the booker
  title: string;
  day: string;
  start_time: string;
  end_time: string;
  created_at: string;
  cancelled: number; // 1 = cancelled
  checked_in_at: string | null;
  released_at: string | null;
}

/** A booking with the room's name, the booker's name and the host's name, for lists. */
export interface BookingRow extends Booking {
  room_name: string;
  user_name: string;
  host_name: string | null;
}

export function dbPath(): string {
  return process.env.ROOMBOOK_DB || DEFAULT_DB;
}

export function connect(): Conn {
  const path = dbPath();
  mkdirSync(dirname(path), { recursive: true });
  const conn = new DatabaseSync(path);
  const { user_version } = conn.prepare("PRAGMA user_version").get() as { user_version: number };
  if (user_version !== SCHEMA_VERSION) rebuild(conn);
  return conn;
}

/** Open the database for one page request, and always close it again. */
export function session<T>(work: (conn: Conn) => T): T {
  const conn = connect();
  try {
    return work(conn);
  } finally {
    conn.close();
  }
}

/** Drop everything and load the demo data again. */
export function rebuild(conn: Conn): void {
  conn.exec("BEGIN");
  for (const table of ["bookings", "users", "rooms"]) conn.exec(`DROP TABLE IF EXISTS ${table}`);
  conn.exec(SCHEMA);
  const addRoom = conn.prepare("INSERT INTO rooms (name, capacity, equipment, description) VALUES (?, ?, ?, ?)");
  for (const room of seed.ROOMS) addRoom.run(...room);
  const addUser = conn.prepare("INSERT INTO users (name, job_title, role) VALUES (?, ?, ?)");
  for (const user of seed.USERS) addUser.run(...user);
  const now = clock.now();
  const addBooking = conn.prepare(
    `INSERT INTO bookings (room_id, user_id, host_id, title, day, start_time, end_time, created_at,
                           checked_in_at, released_at)
     VALUES ((SELECT id FROM rooms WHERE name = ?), (SELECT id FROM users WHERE name = ?),
             (SELECT id FROM users WHERE name = ?), ?, ?, ?, ?, ?, ?, ?)`,
  );
  for (const [room, user, host, title, day, start, end] of seed.sampleBookings(clock.today())) {
    addBooking.run(room, user, host, title, day, start, end, now, null, null);
  }
  for (const [room, user, title, day, start, end, checkedIn, released] of seed.sampleHistory(clock.today())) {
    const releasedAt = released ? `${day}T${clockTime(minutes(start) + 11)}` : null;
    addBooking.run(room, user, null, title, day, start, end, now, checkedIn ? `${day}T${checkedIn}` : null, releasedAt);
  }
  conn.exec(`PRAGMA user_version = ${SCHEMA_VERSION}`);
  conn.exec("COMMIT");
}
