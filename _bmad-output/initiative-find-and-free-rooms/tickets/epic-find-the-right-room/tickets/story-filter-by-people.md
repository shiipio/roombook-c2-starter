---
id: 1
type: story
title: "Filter by people"
parent: epic-find-the-right-room
covers: [E01-REQ-01, E01-REQ-05, E01-REQ-06]
okrs: [OKR-2]
invariants: [INV-1]
context:
  - app/booking.ts
  - app/pages.ts
  - app/views/find.ts
  - app/seed.ts
  - tests/pages.test.ts
after: []
refined: false
hitl: false
risk: low
---

# Filter by people

## Description

**Main point.** The Find a room page gets a "Number of people" field. When it is filled in, the results list only free rooms that seat at least that many people.

**What stays the same.**
- An empty field searches exactly as v1 does: every free room is listed.
- The date, start, end and v1 time rules (R2) and their messages are unchanged.
- Search never lists a room with an active booking that overlaps the chosen time.

**Invalid input.** A number that is 0, negative or not a whole number is ignored, and the search runs without a people filter.

**Demo rooms.** Merlion 4, Orchid 6, Banyan 8, Kampong 10, Raffles 20, Sentosa capacity not set.

## Requirements

- **E01-REQ-01 — Minimum people:** WHEN a user enters a number of people and searches, RoomBook shall list only free rooms whose capacity is equal to or greater than that number.
- **E01-REQ-01 — Number kept:** WHEN RoomBook shows the search results, the Find a room form shall still show the number of people the user entered.
- **E01-REQ-01 — Invalid number:** IF the number of people is 0, negative or not a whole number, THEN RoomBook shall search without a people filter.
- **E01-REQ-01 — Too many people:** IF the number of people is more than any room seats, THEN RoomBook shall list no room whose capacity is set. (Story 4 adds "No room matches" for this case.)
- **E01-REQ-05 — Filters are optional:** IF a user leaves the number of people empty, THEN RoomBook shall list every free room, as in v1.
- **E01-REQ-06 — Quick search:** Search should be quick, with any combination of filters. Not testable until a threshold is set (see Notes).

## Invariants & Boundaries

- Binding invariants: `INV-1` (No double booking)
- Must not change: v1 R2 time checks and their messages; the Book button and the booking form.
- Must not change: "No room matches" and alternatives belong to story 4; until then an empty result keeps the v1 message.

## Verification

All cases use the demo data on the demo day (the next working day after "now"), 17:00–18:00, when no demo booking overlaps.

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-01 | 8 people | Banyan, Kampong, Raffles listed; Merlion, Orchid not listed; Sentosa per the open question | Page test on `/find` |
| E01-REQ-01 | 8 people, 10:00–11:00 on the demo day (Banyan booked) | Banyan, Kampong and Raffles not listed (overlapping demo bookings); Sentosa per the open question | Page test (INV-1) |
| E01-REQ-01 | 8 people, then results shown | People field shows 8 | Page test |
| E01-REQ-01 | 0, -3, 2.5, "abc" | Same rooms as an empty field | Page test, one per value |
| E01-REQ-01 | 21 people | No room with a capacity set is listed | Page test |
| E01-REQ-05 | Field empty | Same rooms as v1 lists for that time | Page test |
| Sentosa | 8 people | Per the answer to the open question | Page test, once settled |

Verify: start the app with `npm start`, open Find a room, choose the demo day 17:00–18:00, enter 8 people, and check that Banyan, Kampong and Raffles are listed and Merlion and Orchid are not (Sentosa per the open question).

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/epic-find-the-right-room.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md, section Rules, edge cases and failure modes
- prd — docs/prd-v1.md, section 5 Rules

## Notes

- Unknown: does a people filter include or exclude a room whose capacity is not set (Sentosa)? Owner: Mei Ling Goh. Gates the start (entry `unknown`).
- Assumption: "not a whole number" (so 2.5 is ignored) tightens the epic PRD's "not a number"; confirm with the product team.
- Open question: E01-REQ-06 has no number; the product team sets a threshold or drops it (see epic Notes).
