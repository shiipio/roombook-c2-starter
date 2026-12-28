---
title: "E02 Release unused rooms: Epic PRD"
template: prd-epic
label: "Epic PRD"
version: 1.2.0
status: final
created: 2026-12-16
updated: 2026-12-16
sources:
  - _bmad-output/initiative-find-and-free-rooms/prd-find-and-free-rooms/prd-find-and-free-rooms.md
  - docs/prd-v1.md
  - docs/feature-request.md
  - docs/email-mr-tan.md
  - app/booking.ts
---

# E02 Release unused rooms: Epic PRD

## Table of Contents

- [Context](#context)
- [Journeys and flows](#journeys-and-flows)
- [Requirements](#requirements)
- [Rules, edge cases and failure modes](#rules-edge-cases-and-failure-modes)
- [Instrumentation](#instrumentation)
- [Changes to the parent](#changes-to-the-parent)
- [Chunky story slice map](#chunky-story-slice-map)
- [Open questions](#open-questions)

## Context

Parent: [initiative PRD](../../../prd-find-and-free-rooms/prd-find-and-free-rooms.md). Objective: rooms that are booked but not used go back to being free. Owns CAP-2. Moves no-shows (OKR-1 -> Good, under 10%) and check-in use (OKR-3 -> Good, 80%). Binding: No double booking (INV-1), Not before the start (INV-2), Cancelled stays cancelled (INV-3). Out for this epic: reminders by email or chat, calendar integration.

## Journeys and flows

**E02-UJ-1 — Priya checks in.**
1. Priya booked Banyan for 10:00–11:00. At 09:57 she opens My bookings and sees a Check in button (E02-REQ-01).
2. She presses it; the booking shows "Checked in" (E02-REQ-02).

**E02-UJ-2 — An unused room goes back to the pool.**
1. Jason booked Orchid for 14:00–15:00 and does not go. Nobody checks in.
2. RoomBook releases the booking (E02-REQ-03). Jason's My bookings shows it as Released (E02-REQ-07).
3. At 14:20 Marcus searches and sees Orchid free; he books it from 14:20 (E02-REQ-05, E02-REQ-06).

**E02-UJ-3 — Mei Ling reviews no-shows.** On the Admin page, Mei Ling sees how many bookings each room lost to no-shows in the last 4 weeks (E02-REQ-08).

## Requirements

- **E02-REQ-01 — Check-in window opens:** WHEN a booking is 5 minutes or less from its start time, RoomBook shall show a Check in button for that booking on the booker's My bookings page.
  - *Acceptance:* for a 10:00 booking, the button is not shown at 09:54 and is shown at 09:55.
- **E02-REQ-02 — Check in:** WHEN the booker presses Check in, RoomBook shall mark the booking as checked in.
  - *Acceptance:* after Priya presses Check in at 10:02, My bookings shows her 10:00 booking as "Checked in".
- **E02-REQ-03 — Release:** IF nobody checks in shortly after the start, THEN RoomBook shall release the booking.
  - *Acceptance:* a 10:00 booking that nobody checks in is released.
- **E02-REQ-04 — All-day bookings:** WHERE a booking lasts 4 hours or more, RoomBook shall not release it.
  - *Acceptance:* Kampong booked 09:00–17:00 for interviews, with no check-in, is still booked at 09:30.
- **E02-REQ-05 — Released time is free:** WHEN RoomBook releases a booking, RoomBook shall show the room as free in search for the rest of that booking's time.
  - *Acceptance:* after a booking is released, its time slot appears as free in search, or the booking shows as Released in the booker's My bookings.
- **E02-REQ-06 — Rebook from the release:** WHEN RoomBook releases a booking, RoomBook shall let staff book that room from the next 5-minute mark after the release, so no time is wasted.
  - *Acceptance:* a booking released at 10:12 can be rebooked by someone else from 10:15; one released at 10:16 from 10:20.
- **E02-REQ-07 — Booker sees the release:** WHEN RoomBook releases a booking, RoomBook shall show the booking as Released on the booker's My bookings page.
  - *Acceptance:* Jason's 14:00 booking shows "Released" after it is released.
- **E02-REQ-08 (OKR-1) — No-show count:** WHEN a room admin opens the Admin page, RoomBook shall show, for each room, the number of bookings released in the last 28 days.
  - *Acceptance:* with 3 Orchid bookings released in the last 28 days and 1 released 30 days ago, the Orchid row shows 3.
- **E02-REQ-09 (OKR-3) — Check-in count:** WHEN a room admin opens the Admin page, RoomBook shall show, for each room, the number of bookings checked in in the last 28 days.
  - *Acceptance:* the Admin page shows a checked-in count next to each no-show count.

## Rules, edge cases and failure modes

| Case | What RoomBook does |
|---|---|
| Booking cancelled before its start | Never checked in or released (INV-3) |
| Check in pressed before the window opens | No button is shown, so it cannot happen |
| Check in pressed after the booking was released | "This booking was released" message; the booking stays released |
| Booking lasts 4 hours or more | Never released (E02-REQ-04) |
| Two people try to book the released time | v1 rule R1: the second is refused |

## Instrumentation

- Released and checked-in counts per room (E02-REQ-08, E02-REQ-09) are read by Facilities on the Admin page every Monday, for OKR-1 and OKR-3.
- OKR-1 = released bookings ÷ all bookings that reached their start time, in the same 28 days.

## Changes to the parent

None.

## Chunky story slice map

| Story | Outcome | Journey beats |
|---|---|---|
| S1 Check in | The booker can check in from 5 minutes before the start | E02-UJ-1 |
| S2 Release no-shows | Bookings nobody checks in are released | E02-UJ-2 steps 1–2 |
| S3 Released time is free | Released time shows as free and can be rebooked | E02-UJ-2 step 3 |
| S4 No-show count | Room admins see no-show and check-in counts per room | E02-UJ-3 |

**100% REQ Coverage Matrix**

| ID | Story |
|---|---|
| E02-REQ-01 | S1 |
| E02-REQ-02 | S1 |
| E02-REQ-03 | S2 |
| E02-REQ-04 | S2 |
| E02-REQ-05 | S3 |
| E02-REQ-06 | S3 |
| E02-REQ-07 | S2 |
| E02-REQ-08 (OKR-1) | S4 |
| E02-REQ-09 (OKR-3) | S4 |
| INV-1, INV-2, INV-3 | S2, S3 |

## Open questions

- **E02-OQ-1:** release time for senior meetings (parent OQ-1). Owner: Mei Ling Goh and Tan Wee Kiat. Blocks E02-REQ-03.
