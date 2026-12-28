---
id: 4
type: story
title: "S1.4 Say when no room matches, and suggest the nearest alternatives"
parent: "epic-find-the-right-room"
covers: ["E01-REQ-04"]
okrs: []
invariants: ["INV-1"]
context: ["_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/EXPERIENCE.md#no-room-matches"]
after: [1, 2]
refined: true
hitl: false
risk: medium
---

# S1.4 Say when no room matches, and suggest the nearest alternatives

## Description

When filters leave **no room**, say so plainly and suggest what is nearest, instead of an empty page.

- **Where:** the results area of Find a room.
- **Nearest:** rooms that match the filters, at the free times closest to the one asked for, on the same day (Decision 2026-12-17).
- **How many:** up to 3, each with a Book button.

## Requirements

- **E01-REQ-04 — No room matches:** IF no free room matches the search, THEN RoomBook shall say "No room matches" and list up to 3 nearest alternatives.

## Invariants & Boundaries

- Binding invariants: `INV-1`
- Must not change: Results when at least one room matches.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-04 | Raffles booked 09:00–10:00; search 09:00–10:00, 12 people, Video | "No room matches" and at least one alternative: Raffles at a nearby free time | Automated page test |
| E01-REQ-04 | People = 30 | "No room matches"; no alternatives, because no room seats 30 | Automated page test |

Verify: Book Raffles 09:00–10:00, then search 09:00–10:00 for 12 people with Video: the page says No room matches and suggests Raffles at another time.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/epic-find-the-right-room.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
- design — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/EXPERIENCE.md#no-room-matches
