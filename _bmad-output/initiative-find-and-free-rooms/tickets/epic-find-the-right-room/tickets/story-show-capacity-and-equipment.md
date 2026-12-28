---
id: 3
type: story
title: "S1.3 Show capacity and equipment in the results"
parent: "epic-find-the-right-room"
covers: ["E01-REQ-03"]
okrs: ["OKR-2"]
invariants: ["INV-1"]
context: ["_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/mockups/search-with-filters.html"]
after: []
refined: true
hitl: false
risk: low
---

# S1.3 Show capacity and equipment in the results

## Description

Show each listed room's **capacity and equipment** in the search results, so staff can judge a room without knowing the office.

- **Where:** the results table on Find a room.
- **What changes:** a new Equipment column; capacity stays as in v1.

## Requirements

- **E01-REQ-03 — Room details in results:** RoomBook shall show each listed room's capacity and equipment in the search results.

## Invariants & Boundaries

- Binding invariants: `INV-1`
- Must not change: The Book button on each row.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-03 | Search a time when Banyan is free | Banyan row shows "8 people" and "screen, whiteboard" | Automated page test |
| E01-REQ-03 | Search a time when Merlion is free | Merlion row shows "4 people" and "whiteboard" | Automated page test |

Verify: Search any free time: the Banyan row shows 8 people and screen, whiteboard.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/epic-find-the-right-room.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
- design — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/mockups/search-with-filters.html
