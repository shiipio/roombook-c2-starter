<!-- Verified 2026-12-27 against dfcf7c5. -->

# RoomBook

Internal web app for booking the 6 meeting rooms in one office. TypeScript on Node.js 22.18+, Hono, SQLite (`node:sqlite`, built into Node.js), server-rendered HTML views, `node:test` tests, run with npm. Product docs are in `docs/` (v1 PRD, architecture); BMAD planning output goes in `_bmad-output/`.

## Policy

- Commit on the branch you are on: in the course, that is the group's local copy of a `checkpoint/*` branch. Don't create, switch or push branches unless a person asks.
- Change one story at a time and stop for a person's review before starting the next.
- Keep the demo data in `app/seed.ts` fictional; never add real names, emails or phone numbers.
- Every page must work as plain HTML forms. Do not add JavaScript. Use form fields, buttons and links that the server handles, and keep any interactivity server-side.

## Where things are

- Booking rules (overlap, valid times, capacity): `app/booking.ts`.
- Pages and form handlers, one handler per page: `app/pages.ts`; HTML views in `app/views/` (shared header in `layout.ts`).
- Tables, row types, connection and demo-data rebuild: `app/db.ts`; demo rooms, people and bookings: `app/seed.ts`.
- The current time: `app/clock.ts`. Call `clock.now()` or `clock.today()` instead of `new Date()`, so tests can fix the time.
- Product rules and acceptance criteria for v1: `docs/prd-v1.md`. Structure and data model: `docs/architecture.md`.
- Stakeholder input for the next change: `docs/feature-request.md`, `docs/email-mr-tan.md`.

## Running and verifying

- Install the packages once: `npm install` (nothing needs compiling).
- Start the app: `npm start`. It prints the URL; it uses port 8000, or the next free one.
- Run all tests: `npm test` (type check with `tsc`, then the tests; about 2 seconds). Run them before saying a change is finished.
- Check a new machine: `npm run check` (every line must say PASS).
- After changing tables, increase `SCHEMA_VERSION` in `app/db.ts`; the demo database is rebuilt on the next start. Otherwise old `data/roombook.db` files break the app.

## Product terms

Use these words exactly, in code, pages and documents.

- **Booking:** one room reserved for one time range on one day, with a meeting title.
- **Booker:** the person who made the booking ("Booked by" on the pages).
- **Staff:** every user who is not a room admin. Staff book rooms and cancel their own bookings.
- **Room admin:** a user with role `room_admin` (Facilities and the office coordinator). Room admins see every booking for a day on the Admin page and can cancel any booking.
- **Free room:** a room with no active booking that overlaps the chosen time.
- **Capacity:** how many people a room seats. It can be not set for a new room.
- **Equipment:** `screen`, `video` (video conferencing) and `whiteboard`.
- **Cancelled:** a booking someone cancelled. It stays in the database with `cancelled = 1` and no longer blocks the room.
- **Host:** the person a booking is for, when someone else booked it (for example Mr Tan, booked by his assistant Siti). The booker and the host can both check in.
- **Check-in:** the booker or the host pressing Check in on My bookings to confirm the meeting is happening. It is open from 5 minutes before to 10 minutes after the start (until 08:15 for an 08:00 booking).
- **Released:** a booking RoomBook ended because nobody checked in by the end of the check-in window. Its remaining time is free again. A released booking is not a cancelled one: nobody chose to end it.
- **No-show:** a booking that was released.

## Conventions that differ from defaults

- Keep days as `YYYY-MM-DD` text and times as `HH:MM` text, in office local time, in the database and in the code (they compare correctly as text); check input with `booking.parseDay` and `booking.parseTime`.
- Throw `BookingError` with a plain sentence for the user when a rule is broken; pages show the message in a red box.
- After a form is sent, redirect with status 303 to a normal page (post, redirect, get).
- Node.js runs the `.ts` files directly, so import local files with their `.ts` ending and use only types that can be erased (no `enum`, no `namespace`).
- Tests get a fresh temporary database and a fixed time (Monday 11 January 2027, 08:30) from `freshDatabaseForEachTest()` in `tests/helpers.ts`; never use the real date in tests.

## Known pitfalls

- The demo bookings are placed on the next working day after "now", so their date changes every day; look them up, never hardcode their date.
- Open the database only through `db.session(...)` (pages) or `database()` (tests), which close it again; an open connection keeps the database file locked on Windows.
