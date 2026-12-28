---
type: initiative
title: "Find the right room, and free the rooms nobody uses"
parent: none
okrs: ["OKR-1", "OKR-2", "OKR-3"]
sources:
  - _bmad-output/initiative-find-and-free-rooms/brief-find-and-free-rooms/brief-find-and-free-rooms.md
  - _bmad-output/initiative-find-and-free-rooms/prd-find-and-free-rooms/prd-find-and-free-rooms.md
companions:
  - docs/prd-v1.md
  - docs/architecture.md
status: in-progress
risk: medium
---

# Find the right room, and free the rooms nobody uses

## Description

RoomBook v1 lists free rooms but cannot search by size or equipment, and about 30% of bookings are never used. This initiative adds search filters (E01) and check-in with automatic release of unused bookings (E02). See the [PRD addendum](prd-find-and-free-rooms/prd-find-and-free-rooms.md).

## Outcome

Staff get a room that fits on the first search, and booked rooms are rooms in use: no-shows fall from about 30% to under 10%.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Children |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | Share of bookings released as no-shows | ~30% (Nov 2026 count) | 15% | under 10% | under 5% | RoomBook released ÷ all bookings, weekly | E02 |
| OKR-2 | Meetings that change room after they start | "almost daily" | 25% fewer | 50% fewer | 75% fewer | Facilities complaint log, monthly | E01 |
| OKR-3 | Share of used bookings that are checked in | none | 60% | 80% | 95% | RoomBook checked-in ÷ not released, weekly | E02 |

## Capabilities

| ID | Capability / Workstream | Owning Children | OKRs Moved |
| --- | --- | --- | --- |
| CAP-1 | Find a room that fits the meeting | E01 epic-find-the-right-room | OKR-2 |
| CAP-2 | Free the rooms nobody uses | E02 epic-release-unused-rooms | OKR-1, OKR-3 |

## Invariants

- **INV-1 — No double booking:** RoomBook shall never hold two active bookings for the same room whose times overlap.
- **INV-2 — Not before the start:** IF a booking has not reached its start time, THEN RoomBook shall not release it.
- **INV-3 — Cancelled stays cancelled:** IF a booking is cancelled, THEN RoomBook shall not show it as checked in or released.

## Done when

- E01 and E02 are built, checked by a person against their stories, and released.
- A search for 8 people with a screen lists only rooms that fit (CAP-1).
- A booking nobody checks in is released and can be rebooked (CAP-2, INV-1, INV-2).
- Four weeks after release, OKR-1 and OKR-3 are read from RoomBook and reported to Mei Ling Goh.

## Boundaries

- Non-goal: calendar (Outlook) integration.
- Non-goal: room photos or floor plans.
- Non-goal: changes to v1 rules R1 and R2.
- Touch point: Find a room page — used by both epics; owner: epic-find-the-right-room.

## References

- brief — _bmad-output/initiative-find-and-free-rooms/brief-find-and-free-rooms/brief-find-and-free-rooms.md
- prd — _bmad-output/initiative-find-and-free-rooms/prd-find-and-free-rooms/prd-find-and-free-rooms.md, section Epic map
- v1 — docs/prd-v1.md

## Notes

- Decision (2026-12-17): epics adopted verbatim from the PRD Epic map: E01 first, then E02.
- Open question: how to compare the manual November count with RoomBook's released count (PRD OQ-2); owner: product team.
