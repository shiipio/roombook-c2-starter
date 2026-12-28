---
type: epic
title: "Release unused rooms"
parent: initiative-find-and-free-rooms
covers: [CAP-2]
okrs: [OKR-1, OKR-3]
invariants: [INV-1, INV-2, INV-3]
sources:
  - _bmad-output/initiative-find-and-free-rooms/initiative-find-and-free-rooms.md
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md
  - docs/feature-request.md
  - docs/email-mr-tan.md
companions:
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md
after: []
refined: false
risk: high
---

# Release unused rooms

## Description

Bookings get a Check in button on My bookings. A booking nobody checks in is released after its start, its time shows as free in search, and another person can book the room. Room admins see, per room, how many bookings were released and checked in over the last 28 days. Detail is in the [epic PRD](prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md).

## Outcome

Rooms that are booked but not used go back to being free, so no-shows fall to under 10% of bookings (OKR-1, Good) and 80% of used bookings are checked in (OKR-3, Good).

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | Share of bookings released as no-shows | ~30% (Facilities count, Nov 2026) | 15% | under 10% | under 5% | Released bookings ÷ all bookings that reached their start time, same 28 days; Admin page, read every Monday | S4 |
| OKR-3 | Share of used bookings that are checked in | none (new) | 60% | 80% | 95% | Checked-in bookings ÷ bookings not released; Admin page, read every Monday | S4 |

## Invariants

- **INV-1 — No double booking:** RoomBook shall never hold two active bookings for the same room whose times overlap.
- **INV-2 — Not before the start:** IF a booking has not reached its start time, THEN RoomBook shall not release it.
- **INV-3 — Cancelled stays cancelled:** IF a booking is cancelled, THEN RoomBook shall not show it as checked in or released.

## Requirements

- **E02-REQ-01 — Check-in window opens:** WHEN a booking is 5 minutes or less from its start time, RoomBook shall show a Check in button for that booking on the booker's My bookings page.
- **E02-REQ-02 — Check in:** WHEN the booker presses Check in, RoomBook shall mark the booking as checked in.
- **E02-REQ-03 — Release:** IF nobody checks in shortly after the start, THEN RoomBook shall release the booking. ("Shortly" is not set; see Notes.)
- **E02-REQ-04 — All-day bookings:** WHERE a booking lasts 4 hours or more, RoomBook shall not release it.
- **E02-REQ-05 — Released time is free:** WHEN RoomBook releases a booking, RoomBook shall show the room as free in search for the rest of that booking's time.
- **E02-REQ-06 — Rebook from the release:** WHEN RoomBook releases a booking, RoomBook shall let staff book that room from the next 5-minute mark after the release. (Conflicts with v1 R2; see Notes.)
- **E02-REQ-07 — Booker sees the release:** WHEN RoomBook releases a booking, RoomBook shall show the booking as Released on the booker's My bookings page.
- **E02-REQ-08 (OKR-1) — No-show count:** WHEN a room admin opens the Admin page, RoomBook shall show, for each room, the number of bookings released in the last 28 days.
- **E02-REQ-09 (OKR-3) — Check-in count:** WHEN a room admin opens the Admin page, RoomBook shall show, for each room, the number of bookings checked in in the last 28 days.

## Story Coverage Matrix

| Story | Chunky Vertical Slice | Requirements Covered | Binding Invariants | OKRs Moved |
| --- | --- | --- | --- | --- |
| **S1** | Check in | E02-REQ-01, E02-REQ-02 | INV-3 | OKR-3 |
| **S2** | Release no-shows | E02-REQ-03, E02-REQ-04, E02-REQ-07 | INV-1, INV-2, INV-3 | OKR-1 |
| **S3** | Released time is free | E02-REQ-05, E02-REQ-06 | INV-1, INV-2, INV-3 | OKR-1 |
| **S4** | No-show count | E02-REQ-08, E02-REQ-09 | INV-3 | OKR-1, OKR-3 |

## Done when

- A booking nobody checks in is released, and another person can book the room straight away.
- A booking of 4 hours or more is never released.
- No booking is released before its start (INV-2), and no cancelled booking shows as checked in or released (INV-3).
- The Admin page shows released and checked-in counts per room for the last 28 days, read by Facilities every Monday for OKR-1 and OKR-3.

## Boundaries

- Non-goal: reminders by email or chat; calendar integration.
- Touch point: Find a room search — released time must show there; owner: epic-find-the-right-room.
- Must not change: v1 R1 (two people booking the released time: the second is refused); Cancel a booking.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/initiative-find-and-free-rooms.md, section Capabilities
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md, sections Requirements, Rules, edge cases and failure modes
- source — docs/feature-request.md
- source — docs/email-mr-tan.md

## Notes

- Decision (2026-12-27): stories S1–S4 adopted verbatim from the epic PRD Chunky story slice map, left as short outlines until the open questions below are settled. Order S1 → S4; they share My bookings, the booking rules and the Admin page.
- Open question: E02-OQ-1 / OQ-1 — how long after the start a booking is released. Mei Ling asks for 10 minutes (feature request); Mr Tan asks that directors' meetings are never released (email). The 4-hour rule (E02-REQ-04) protects interview days but not senior meetings such as Mr Tan's 90-minute review. Owner: Mei Ling Goh and Tan Wee Kiat. Blocks S2.
- Source conflict: who can check in — the initiative PRD says check-in is "someone confirming the booked meeting is happening"; E02-REQ-02 says only the booker. Many bookings are made by assistants (Siti Rahman for Mr Tan). Owner: product team. Blocks S1.
- Source conflict: E02-REQ-06 and E02-UJ-2 (Marcus books from 14:20) need bookings at 5-minute marks; v1 R2 requires 15-minute steps, and the initiative PRD says R2 stays as it is. Owner: product team. Blocks S3.
- Decision (2026-12-27): E02-REQ-05 acceptance drops its "or the booking shows as Released in the booker's My bookings" branch, because that branch passes without proving the room is free in search; the Released label is checked under E02-REQ-07.
- Open question: OKR-1 denominator — E02-REQ-08 shows counts only; nothing shows "all bookings that reached their start time", so OKR-1 cannot be read as a ratio from RoomBook. Owner: product team. Affects S4.
- Assumption: how and when RoomBook releases a booking (the app has no scheduler) and the table change for checked-in and released states need an architecture decision. Recommended: Winston (architect, arch-epic) in a fresh chat before S1 is detailed.
- Assumption: risk is high because a wrong release loses a meeting (counter-metric target zero).
- Decision (2026-12-27): S1 owns the table change for checked-in and released states, with the `SCHEMA_VERSION` increase, and stores when each booking was checked in or released for the 28-day counts; S2 and S4 rely on it.
- Open question: when does the Check in button disappear (at release, at the end, or never)? The epic PRD does not say. Settle when S1 is detailed.
- Waits on architecture: S2 cannot be detailed until the release mechanism is decided (see the Assumption above).
- Decision (2026-12-27): S3 and backlog bug "Rooms can be booked after 20:00" change the same booking time checks; build the bug first or rebase S3 on it.
- Decision (2026-12-27): S3's check books from the next bookable time after the release, because v1 refuses a start time in the past.
