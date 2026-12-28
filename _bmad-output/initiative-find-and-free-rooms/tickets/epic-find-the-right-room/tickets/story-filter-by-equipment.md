---
id: 2
type: story
title: "Filter by equipment"
parent: epic-find-the-right-room
covers: [E01-REQ-02, E01-REQ-05, E01-REQ-06]
okrs: [OKR-2]
invariants: [INV-1]
context:
  - app/booking.ts
  - app/pages.ts
  - app/views/find.ts
  - app/seed.ts
  - tests/pages.test.ts
after: [1]
refined: false
hitl: false
risk: low
---

# Filter by equipment

## Description

**Main point.** The Find a room page gets three tick boxes: Screen, Video and Whiteboard. When one or more are ticked, the results list only free rooms that have every ticked item.

**How it combines.**
- Equipment filters work alone and together with the number-of-people filter from story 1.
- With nothing ticked and no number, the search is the same as v1.

**Demo equipment.** Merlion whiteboard; Orchid screen, whiteboard; Banyan screen, whiteboard; Kampong whiteboard; Raffles screen, video, whiteboard; Sentosa screen, video.

## Requirements

- **E01-REQ-02 — Equipment:** WHEN a user ticks one or more equipment items (screen, video, whiteboard) and searches, RoomBook shall list only free rooms that have every ticked item.
- **E01-REQ-02 — With people:** WHEN a user sets a number of people and ticks equipment, RoomBook shall list only free rooms that meet both filters.
- **E01-REQ-02 — Ticks kept:** WHEN RoomBook shows the search results, the Find a room form shall still show the ticked items.
- **E01-REQ-05 — Filters are optional:** IF a user ticks no equipment and leaves the number of people empty, THEN RoomBook shall list every free room, as in v1.
- **E01-REQ-06 — Quick search:** Search should be quick, with any combination of filters. Not testable until a threshold is set (see Notes).

## Invariants & Boundaries

- Binding invariants: `INV-1` (No double booking)
- Must not change: the people filter behavior from story 1; v1 R2 time checks.

## Verification

All cases use the demo data on the demo day, 17:00–18:00, unless stated.

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-02 | 8 people, Screen | Banyan, Raffles listed; Kampong not listed; Sentosa (screen, capacity not set) per story 1's open question | Page test on `/find` |
| E01-REQ-02 | Screen, Video, Whiteboard | Only Raffles listed | Page test |
| E01-REQ-02 | Video only | Raffles and Sentosa listed | Page test |
| E01-REQ-02 | Screen, 10:00–11:00 (Banyan booked) | Banyan not listed | Page test (INV-1) |
| E01-REQ-02 | Screen ticked, then results shown | Screen still ticked | Page test |
| E01-REQ-05 | Nothing ticked, no number | Same rooms as v1 | Page test |

Verify: start the app, open Find a room, choose the demo day 17:00–18:00, enter 8 people, tick Screen, and check that Banyan and Raffles are listed and Kampong is not (Sentosa per story 1's open question).

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/epic-find-the-right-room.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md, section Journeys and flows

## Notes

- Open question: E01-REQ-06 has no number; the product team sets a threshold or drops it (see epic Notes).
