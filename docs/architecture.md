---
title: "RoomBook: Architecture"
status: current
updated: 2027-01-29
---

# RoomBook: Architecture

## In one paragraph

RoomBook is one small TypeScript web app that runs on Node.js. The server builds every page as plain HTML, and the browser sends plain HTML forms back. There is no separate front end, no build step and no external service. Data lives in one SQLite file. The whole app runs on a laptop with one command.

## Stack

| Part | Choice | Why |
|---|---|---|
| Language | TypeScript, run directly by Node.js 22.18 or newer | Node.js strips the types itself, so there is no build step; `tsc` only checks the types |
| Web framework | Hono, with its Node.js server | Small and well documented; pure JavaScript with no dependencies of its own |
| Pages | HTML written in Hono's `html` templates, rendered on the server | No front-end build, works in any browser; values are escaped automatically |
| Database | SQLite (`data/roombook.db`) through `node:sqlite`, built into Node.js | One file, nothing to install and nothing to compile |
| Tests | Node.js's built-in test runner (`node:test`), after a type check | Fast; tests use their own temporary database |
| Running it | `npm start`, `npm test`, `npm run check` | The same three commands on Windows and macOS |

### Why `node:sqlite`

RoomBook has to install with a plain `npm install` on locked-down Windows laptops: no compiler, no admin rights, often a company proxy. Three options were compared:

- **`better-sqlite3`** is the usual choice, but it is a native module. `npm install` downloads a prebuilt binary from GitHub, and when that download is blocked, or there is no binary yet for a new Node.js version, it falls back to compiling C++, which needs Visual Studio Build Tools and Python. That is the most common reason a Node.js course setup fails on Windows.
- **`sql.js`** (SQLite compiled to WebAssembly) installs anywhere, but it keeps the database in memory, so the app would have to write the whole file back after every change. More code, and easy to get wrong.
- **`node:sqlite`** is part of Node.js itself (no flag needed since Node.js 22.13). Nothing is downloaded or compiled, and its synchronous API is as simple as `better-sqlite3`'s.

RoomBook uses `node:sqlite`. On Node.js 22 it still prints "ExperimentalWarning: SQLite is an experimental feature" (Node.js 24 no longer does); the `npm` scripts start Node.js with `--disable-warning=ExperimentalWarning`, so participants never see it. The API RoomBook uses (`DatabaseSync`, `prepare`, `get`, `all`, `run`, `exec`) has been stable since Node.js 22.13.

No package RoomBook installs contains native code: Hono, its Node.js server, TypeScript 6 and the Node.js type definitions are all plain JavaScript. (TypeScript 7 is a native binary, so it is not used.)

## Files

```
app/
  server.ts     starts the web server (npm start)
  pages.ts      the pages: one handler per page or form
  booking.ts    the booking rules (R1 overlap, R2 valid times, R3 capacity) and search filters
  checkin.ts    check-in and release of unused bookings (epic E02)
  db.ts         database tables and their types, connection, rebuild with demo data
  seed.ts       the demo data: 6 rooms, 8 people, a few bookings
  clock.ts      "now", in one place so tests can set it, and helpers for days
  views/        one HTML view per page, plus layout.ts for the header
tests/          node:test tests: rules, database, pages; helpers.ts sets them up
check.mjs       setup check for new machines (plain JavaScript, so it runs on any Node.js)
```

## Data

```mermaid
erDiagram
  ROOMS ||--o{ BOOKINGS : "is booked in"
  USERS ||--o{ BOOKINGS : "makes"
  ROOMS { int id string name int capacity string equipment string description }
  USERS { int id string name string job_title string role }
  BOOKINGS { int id int room_id int user_id int host_id string title string day string start_time string end_time bool cancelled string checked_in_at string released_at }
```

- `capacity` can be empty while Facilities has not measured a new room yet.
- `equipment` is a comma-separated list of `screen`, `video` and `whiteboard`.
- `role` is `staff` or `room_admin`.
- Cancelling a booking sets `cancelled`; nothing is deleted.
- `host_id` is the person a booking is for, when someone else booked it. Empty means the booker.
- Checking in sets `checked_in_at`. Releasing a booking sets `released_at`; a released booking no longer blocks the room.
- Days are stored as `YYYY-MM-DD` and times as `HH:MM`, in office local time. The code keeps them as text too, because text in these formats compares and sorts correctly.

## How a page works

1. The browser asks for a page, for example `GET /find?day=2027-01-12&start=10:00&end=11:00`.
2. `pages.ts` finds out who the user is from a cookie set by the "You are" dropdown.
3. `pages.ts` asks `booking.ts` for the answer (free rooms, or create a booking).
4. `booking.ts` applies the rules and reads or writes SQLite through `db.ts`.
5. `pages.ts` renders a view and sends back HTML. After a form is sent, the server redirects to a normal page (post, redirect, get), so refreshing never books twice.

Rule problems throw `BookingError` with a sentence for the user, which the page shows in a red box.

## Demo data and the database file

- The database file is created on first start and filled from `seed.ts`. The demo bookings are placed on the next working day, so there is always something to see.
- `db.ts` has a `SCHEMA_VERSION`. When it changes, the file is rebuilt from the demo data. To reset the demo data by hand, stop the app and delete the `data/` folder.

## Testing

- `npm test` checks the types with `tsc`, then runs every test, in about 2 seconds.
- Each test gets a new temporary database, and "now" is fixed to Monday 11 January 2027, 08:30 (`tests/helpers.ts`).

## Not in this design

- No logins: the user dropdown is trusted, because this is an internal tool.
- No email, calendar or chat integration.
- No background jobs. Unused bookings are released when anyone opens a page (`checkin.releaseNoShows`), with `released_at` set to the minute check-in closed, so the result is the same as a timer.
