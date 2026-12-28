---
type: epic
title: "E01 Find the right room"
parent: "initiative-find-and-free-rooms"
covers: ["CAP-1"]
okrs: ["OKR-2"]
invariants: ["INV-1"]
sources:
  - _bmad-output/initiative-find-and-free-rooms/prd-find-and-free-rooms/prd-find-and-free-rooms.md
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
companions:
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/EXPERIENCE.md
status: done
refined: true
risk: low
---

# E01 Find the right room

## Description

Staff search the Find a room page by number of people and by equipment, and see each room's capacity and equipment, so they book a room that fits first time. Requirements come from the [Epic PRD](prd-epic-find-the-right-room/prd-epic-find-the-right-room.md); screens are sketched in [EXPERIENCE.md](ux-epic-find-the-right-room/EXPERIENCE.md).

## Outcome

Staff who need a room for 8 with a screen find one on their first search, and fewer meetings change room after they start (OKR-2).

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-2 | Meetings that change room after they start | "almost daily" | 25% fewer | 50% fewer | 75% fewer | Facilities complaint log, monthly | S1.1, S1.2, S1.3 |

## Invariants

- **INV-1 — No double booking:** RoomBook shall never hold two active bookings for the same room whose times overlap.

## Requirements

- **E01-REQ-01 — Minimum people:** WHEN a user enters a number of people and searches, RoomBook shall list only free rooms whose capacity is equal to or greater than that number.
- **E01-REQ-02 — Equipment:** WHEN a user ticks one or more equipment items (screen, video, whiteboard) and searches, RoomBook shall list only free rooms that have every ticked item.
- **E01-REQ-03 — Room details in results:** RoomBook shall show each listed room's capacity and equipment in the search results.
- **E01-REQ-04 — No room matches:** IF no free room matches the search, THEN RoomBook shall say "No room matches" and list up to 3 nearest alternatives.
- **E01-REQ-05 — Filters are optional:** IF a user sets no filters, THEN RoomBook shall list every free room, as in v1.
- **E01-REQ-06 — Search response time:** WHEN a user searches with any combination of filters, RoomBook shall show the results page within 1 second.

- **E01-REQ-07 — Rooms with no capacity set:** WHEN a user searches with a number of people, RoomBook shall keep rooms whose capacity is not set in the results, marked "Not set".
- **E01-REQ-08 — Search keeps the filters:** WHEN RoomBook shows search results, RoomBook shall show the search form with the same date, times, number of people and equipment the user searched with.

## Story Coverage Matrix

| Story | Chunky Vertical Slice | Requirements Covered | Binding Invariants | OKRs Moved |
| --- | --- | --- | --- | --- |
| **S1.1** | Staff enter how many people are coming and see only the free rooms that seat at least that many. | E01-REQ-01, E01-REQ-05, E01-REQ-06 | INV-1 | OKR-2 |
| **S1.2** | Staff tick screen, video or whiteboard and see only the free rooms that have everything they ticked. | E01-REQ-02, E01-REQ-05, E01-REQ-06 | INV-1 | OKR-2 |
| **S1.3** | Each room in the search results shows how many people it seats and what equipment it has. | E01-REQ-03 | INV-1 | OKR-2 |
| **S1.4** | When no free room fits, RoomBook says so and suggests up to 3 nearest alternatives on the same day. | E01-REQ-04 | INV-1 | — |
| **Bug 1.6** | A room that seats exactly the number searched for is listed. | E01-REQ-01 | INV-1 | — |
| **Bug 1.7** | The search form keeps its filters. | E01-REQ-08 | INV-1 | — |
| **Bug 1.8** | Rooms with no capacity set stay in filtered results. | E01-REQ-07 | INV-1 | — |
| **S1.5** | Each room in the search results shows a photo, so staff can see the layout before they book. | E01-REQ-03 | INV-1 | — |

## Done when

- A search for 8 people with a screen lists only free rooms that seat 8 or more and have a screen.
- A search with no filters lists the same rooms as v1 (E01-REQ-05).
- Search never lists a room that is booked at that time (INV-1).
- Facilities reads OKR-2 from the complaint log one month after release.

## Boundaries

- Non-goal: check-in and release (E02).
- Non-goal: floor plans.
- Touch point: free-room check in `app/booking.ts` — E02 adds released bookings to it; owner: epic-release-unused-rooms.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/initiative-find-and-free-rooms.md, section Capabilities
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md, section Requirements
- design — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/EXPERIENCE.md

## Notes

- Decision (2026-12-17): "nearest alternatives" means the rooms that match, at the nearest free times on the same day (Mei Ling Goh). Settles E01-OQ-1.
- Decision (2026-12-17): stories adopted from the Epic PRD slice map, plus S1.5 room photos to make the results easier to judge.
- Decision (2027-01-05, ready-to-build review): S1.5 room photos dropped; nobody asked for it and photos are a non-goal of the initiative.
- Decision (2027-01-12, S1.1 review): rooms with no capacity set stay in filtered results, marked "Not set" (E01-REQ-07); search keeps its filters (E01-REQ-08). Three bugs raised against S1.1 (entries 6, 7, 8).
- Parked: OKR-2 is read from the Facilities complaint log, outside RoomBook, so no RoomBook requirement measures it (Epic PRD, Instrumentation).
