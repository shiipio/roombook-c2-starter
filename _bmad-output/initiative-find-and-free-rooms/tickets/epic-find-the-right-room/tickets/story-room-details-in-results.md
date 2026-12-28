---
id: 3
type: story
title: "Room details in results"
parent: epic-find-the-right-room
covers: [E01-REQ-03]
okrs: [OKR-2]
invariants: [INV-1]
context:
  - app/views/find.ts
  - app/seed.ts
  - tests/pages.test.ts
after: [2]
refined: false
hitl: false
risk: low
---

# Room details in results

## Description

**Main point.** Each room in the Find a room results shows its equipment next to its capacity, so staff can see why a room fits.

**Details.**
- Capacity shows as "N people", or "Not set" when the room has no capacity yet (as in v1).
- Equipment shows as a comma-separated list using the product words screen, video and whiteboard.

## Requirements

- **E01-REQ-03 — Capacity shown:** RoomBook shall show each listed room's capacity in the search results.
- **E01-REQ-03 — Equipment shown:** RoomBook shall show each listed room's equipment in the search results.
- **E01-REQ-03 — Capacity not set:** IF a listed room has no capacity set, THEN RoomBook shall show "Not set" for its capacity.
- **E01-REQ-03 — No equipment:** IF a listed room has no equipment, THEN RoomBook shall show "None" for its equipment.

## Invariants & Boundaries

- Binding invariants: `INV-1` (No double booking)
- Must not change: which rooms are listed (stories 1 and 2).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-03 | Search with Banyan free | Banyan row shows "8 people" and "screen, whiteboard" | Page test on `/find` |
| E01-REQ-03 | Search with Sentosa free | Sentosa row shows "Not set" and "screen, video" | Page test |
| E01-REQ-03 | A test room with no equipment | Its row shows "None" | Page test with a test room |

Verify: start the app, search the demo day 17:00–18:00 with no filters, and check that the Banyan row shows "8 people" and "screen, whiteboard".

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/epic-find-the-right-room.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md, section Requirements

## Notes

- Assumption: "None" for a room with no equipment is a wording choice by Sofia; the PRD does not say. Confirm with the product team.
