---
type: epic
title: "E02 Release unused rooms"
parent: "initiative-find-and-free-rooms"
covers: ["CAP-2"]
okrs: ["OKR-1", "OKR-3"]
invariants: ["INV-1", "INV-2", "INV-3"]
sources:
  - _bmad-output/initiative-find-and-free-rooms/prd-find-and-free-rooms/prd-find-and-free-rooms.md
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md
companions:
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/ux-epic-release-unused-rooms/EXPERIENCE.md
status: done
refined: true
risk: high
---

# E02 Release unused rooms

## Description

Bookings can be checked in from My bookings by the booker or the host. Bookings nobody checks in are released and their time shows as free again. Room admins see no-show counts. Requirements come from the [Epic PRD](prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md); screens are sketched in [EXPERIENCE.md](ux-epic-release-unused-rooms/EXPERIENCE.md).

## Outcome

Booked rooms are rooms in use: no-shows fall from about 30% to under 10% (OKR-1), and 80% of used bookings are checked in (OKR-3).

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | Share of bookings released as no-shows | ~30% | 15% | under 10% | under 5% | RoomBook released ÷ all bookings, weekly | S2.2, S2.4 |
| OKR-3 | Share of used bookings that are checked in | none | 60% | 80% | 95% | RoomBook checked-in ÷ not released, weekly | S2.1, S2.4 |

## Invariants

- **INV-1 — No double booking:** RoomBook shall never hold two active bookings for the same room whose times overlap.
- **INV-2 — Not before the start:** IF a booking has not reached its start time, THEN RoomBook shall not release it.
- **INV-3 — Cancelled stays cancelled:** IF a booking is cancelled, THEN RoomBook shall not show it as checked in or released.

## Requirements

- **E02-REQ-01 — Check-in window:** WHILE a booking is between 5 minutes before and 10 minutes after its start time, RoomBook shall show a Check in button for that booking on the My bookings page of its booker and of its host.
- **E02-REQ-02 — Check in:** WHEN the booker or the host presses Check in, RoomBook shall mark the booking as checked in.
- **E02-REQ-03 — Release:** IF nobody checks in by 10 minutes after the start, THEN RoomBook shall release the booking.
- **E02-REQ-04 — All-day bookings:** WHERE a booking lasts 4 hours or more, RoomBook shall not release it.
- **E02-REQ-05 — Released time is free:** WHEN RoomBook releases a booking, RoomBook shall show the room as free in search for the rest of that booking's time.
- **E02-REQ-06 — Rebook from the release:** WHEN RoomBook releases a booking, RoomBook shall let staff book that room from the next 15-minute step after the release, following v1 rule R2.
- **E02-REQ-07 — Booker sees the release:** WHEN RoomBook releases a booking, RoomBook shall show the booking as Released on the booker's My bookings page.
- **E02-REQ-08 (OKR-1) — No-show count:** WHEN a room admin opens the Admin page, RoomBook shall show, for each room, the number of bookings released in the last 28 days.
- **E02-REQ-09 (OKR-3) — Check-in count:** WHEN a room admin opens the Admin page, RoomBook shall show, for each room, the number of bookings checked in in the last 28 days.
- **E02-REQ-10 — First meeting of the day:** WHERE a booking starts at 08:00, when the office opens, RoomBook shall keep its check-in window open until 08:15 and release it only after 08:15.
- **E02-REQ-11 — Booked for someone else:** WHEN a user books a room, RoomBook shall let them choose a host from the list of people, and show the booking on the host's My bookings page.

## Story Coverage Matrix

| Story | Chunky Vertical Slice | Requirements Covered | Binding Invariants | OKRs Moved |
| --- | --- | --- | --- | --- |
| **S2.1** | The booker or the host checks in from My bookings, from 5 minutes before to 10 minutes after the start; bookings can name a host. | E02-REQ-01, E02-REQ-02, E02-REQ-10, E02-REQ-11 | INV-1, INV-2, INV-3 | OKR-3 |
| **S2.2** | Bookings nobody checks in by 10 minutes after the start are released, and the booker sees them as Released. | E02-REQ-03, E02-REQ-04, E02-REQ-07 | INV-1, INV-2, INV-3 | OKR-1 |
| **S2.3** | The rest of a released booking's time shows as free on Find a room and can be booked from the next 15-minute step. | E02-REQ-05, E02-REQ-06 | INV-1, INV-2, INV-3 | — |
| **S2.4** | The Admin page shows, for each room, how many bookings were released and how many were checked in during the last 28 days. | E02-REQ-08, E02-REQ-09 | INV-1, INV-2, INV-3 | OKR-1, OKR-3 |
| **S2.5** | Every booking, check-in and release appears in the booker's Outlook calendar, so people see a release where they already look. | E02-REQ-07 | INV-1, INV-2, INV-3 | — |

## Done when

- A booking nobody checks in is released 10 minutes after its start and can be rebooked (INV-1, INV-2).
- An assistant can check in for the host they booked for.
- Room admins see released and checked-in counts per room (OKR-1, OKR-3).
- Facilities emails all staff about check-in before release.

## Boundaries

- Non-goal: reminders by email or chat.
- Non-goal: changes to v1 rules R1 and R2.
- Touch point: free-room search (E01) — released time must show as free; owner: epic-find-the-right-room.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/initiative-find-and-free-rooms.md, section Capabilities
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md, section Requirements
- design — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/ux-epic-release-unused-rooms/EXPERIENCE.md

## Notes

- Decision (2026-12-17): 10-minute release for every booking; the booker or host can check in (parent PRD).
- Decision (2026-12-17): stories adopted from the Epic PRD slice map, plus S2.5 calendar sync so that releases show up where people already look.
- Decision (2027-01-05, ready-to-build review): S2.5 calendar sync dropped; nobody asked for it and calendar integration is a non-goal of the initiative.
- Decision (2027-01-05, ready-to-build review): E02-REQ-04 (all-day bookings) had no story; added to S2.2.
