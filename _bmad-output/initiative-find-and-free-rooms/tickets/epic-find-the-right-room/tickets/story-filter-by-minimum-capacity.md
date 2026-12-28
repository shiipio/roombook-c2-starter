---
id: 1
type: story
title: "S1.1 Filter rooms by minimum capacity"
parent: "epic-find-the-right-room"
covers: ["E01-REQ-01", "E01-REQ-05", "E01-REQ-06"]
okrs: ["OKR-2"]
invariants: ["INV-1"]
context: ["_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/EXPERIENCE.md#search-with-filters", "_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/mockups/search-with-filters.html"]
after: []
refined: true
hitl: false
risk: low
---

# S1.1 Filter rooms by minimum capacity

## Description

Add a **People** field to the Find a room page, so staff see only rooms big enough for their meeting.

- **Where:** the search form on Find a room (`app/views/find.ts`) and the free-room search (`app/booking.ts`).
- **What changes:** a number entered in People removes every room that seats fewer people from the results.
- **What stays:** with People left empty, the page works exactly as in v1.

## Requirements

- **E01-REQ-01 — Minimum people:** WHEN a user enters a number of people and searches, RoomBook shall list only free rooms whose capacity is equal to or greater than that number.
- **E01-REQ-05 — Filters are optional:** IF a user sets no filters, THEN RoomBook shall list every free room, as in v1.
- **E01-REQ-06 — Search response time:** WHEN a user searches with any combination of filters, RoomBook shall show the results page within 1 second.
- **S1.1-01 — People field:** The Find a room page shall show a People field beside the date and times.

## Invariants & Boundaries

- Binding invariants: `INV-1`
- Must not change: v1 search without People (E01-REQ-05).
- Must not change: Booking from a result row (the Book button).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-01 | People = 8, a day with no bookings, 10:00–11:00 | Banyan (8), Kampong (10), Raffles (20) listed; Merlion (4), Orchid (6) not listed | Automated page test; live check |
| E01-REQ-01 | People = 12 | Raffles listed; Merlion, Orchid, Banyan, Kampong not listed | Automated page test |
| E01-REQ-05 | People empty | All free rooms listed, as in v1 | Automated page test |
| E01-REQ-06 | People = 8 on the demo data | Results page within 1 second | Live check, 20 tries |
| S1.1-01 | Open Find a room | A People field is shown | Live check |

Verify: Search a day with no bookings, 10:00–11:00, for 8 people: Banyan, Kampong and Raffles are listed; Merlion and Orchid are not.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/epic-find-the-right-room.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
- design — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/EXPERIENCE.md#search-with-filters
- design — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/mockups/search-with-filters.html
