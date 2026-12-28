---
type: epic
title: "Find the right room"
parent: initiative-find-and-free-rooms
covers: [CAP-1]
okrs: [OKR-2]
invariants: [INV-1]
sources:
  - _bmad-output/initiative-find-and-free-rooms/initiative-find-and-free-rooms.md
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
companions:
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
after: []
refined: false
risk: medium
---

# Find the right room

## Description

The Find a room page gets a number-of-people filter and equipment filters (screen, video, whiteboard), and each result shows the room's capacity and equipment. When nothing fits, the page says so and suggests alternatives. Today (v1) the page lists every free room with its capacity only. Detail is in the [epic PRD](prd-epic-find-the-right-room/prd-epic-find-the-right-room.md).

## Outcome

Staff find a free room that fits their meeting on the first search, so meetings that change room after they start fall by 50% (OKR-2, Good).

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-2 | Meetings that change room after they start | "almost daily" (complaints to Facilities) | 25% fewer | 50% fewer | 75% fewer | Facilities complaint log, read monthly; no RoomBook events | S1–S4 (outside RoomBook) |

## Invariants

- **INV-1 — No double booking:** RoomBook shall never hold two active bookings for the same room whose times overlap. Search shall never offer a booked room.

## Requirements

- **E01-REQ-01 — Minimum people:** WHEN a user enters a number of people and searches, RoomBook shall list only free rooms whose capacity is equal to or greater than that number.
- **E01-REQ-02 — Equipment:** WHEN a user ticks one or more equipment items (screen, video, whiteboard) and searches, RoomBook shall list only free rooms that have every ticked item.
- **E01-REQ-03 — Room details in results:** RoomBook shall show each listed room's capacity and equipment in the search results.
- **E01-REQ-04 — No room matches:** IF no free room matches the search, THEN RoomBook shall say "No room matches" and list up to 3 nearest alternatives.
- **E01-REQ-05 — Filters are optional:** IF a user sets no filters, THEN RoomBook shall list every free room, as in v1.
- **E01-REQ-06 — Quick search:** Search should be quick, with any combination of filters. (Not yet testable; see Notes.)

## Story Coverage Matrix

| Story | Chunky Vertical Slice | Requirements Covered | Binding Invariants | OKRs Moved |
| --- | --- | --- | --- | --- |
| **S1** | Filter by people | E01-REQ-01, E01-REQ-05, E01-REQ-06 | INV-1 | OKR-2 |
| **S2** | Filter by equipment | E01-REQ-02, E01-REQ-05, E01-REQ-06 | INV-1 | OKR-2 |
| **S3** | Room details in results | E01-REQ-03 | INV-1 | OKR-2 |
| **S4** | No room matches | E01-REQ-04 | INV-1 | OKR-2 |

## Done when

- A search for 8 people with a screen lists only free rooms that seat 8 or more and have a screen (Banyan and Raffles in the demo data).
- A search with no filters lists the same rooms as v1.
- A search that nothing matches shows "No room matches" with at least one alternative.
- No search result offers a room that has an active booking overlapping the chosen time (INV-1).
- Facilities reads the complaint log monthly for OKR-2 after this epic ships.

## Boundaries

- Non-goal: check-in, release and no-show counts (epic-release-unused-rooms).
- Non-goal: room photos, floor plans.
- Must not change: v1 R1 and R2 booking rules; the v1 out-of-hours message.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/initiative-find-and-free-rooms.md, section Capabilities
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md, sections Requirements, Rules, edge cases and failure modes

## Notes

- Decision (2026-12-27): stories S1–S4 adopted verbatim from the epic PRD Chunky story slice map. They share one code lane (the search and the Find a room page) and build in order S1 → S4.
- Open question: E01-OQ-1 — what counts as "nearest" for alternatives: the same room at another time, or another room at the same time? Owner: Mei Ling Goh. Blocks S4 (E01-REQ-04).
- Open question: E01-REQ-06 — "should be quick" and "feels as fast" have no number, so no test can pass or fail them. Needs a threshold from the product team, or the requirement is dropped. S1 and S2 cannot prove it until then.
- Open question: capacity not set — Sentosa has no capacity yet (screen, video). Does a people filter include or exclude a room whose capacity is not set? Owner: Mei Ling Goh. Blocks S1.
- Assumption: no UX design run for this epic; stories follow the existing Find a room page layout. Offer Sally (UX designer) in a fresh chat if the layout of filters needs settling.
- Parked: OKR-2 — measured outside RoomBook from the Facilities complaint log (monthly), so no requirement or story records it; the epic PRD says no RoomBook events are needed.
