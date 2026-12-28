---
id: 5
type: story
title: "S1.5 Show a photo of each room"
parent: "epic-find-the-right-room"
covers: ["E01-REQ-03"]
okrs: []
invariants: ["INV-1"]
context: []
after: []
refined: true
hitl: false
risk: low
---

# S1.5 Show a photo of each room

## Description

Show a **photo of each room** in the search results, so staff can see the table, screen and seats before they book.

- **Where:** the results table on Find a room, and the Book page.
- **Photos:** room admins upload one photo per room on the Admin page.

## Requirements

- **E01-REQ-03 — Room details in results:** RoomBook shall show each listed room's capacity and equipment in the search results.
- **S1.5-01 — Upload a photo:** WHEN a room admin uploads a photo for a room on the Admin page, RoomBook shall store it as that room's photo.
- **S1.5-02 — Show the photo:** RoomBook shall show each room's photo in the search results and on the Book page.

## Invariants & Boundaries

- Binding invariants: `INV-1`
- Must not change: Room capacity and equipment (S1.3).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| S1.5-01 | Mei Ling uploads banyan.jpg for Banyan | Banyan has a photo | Automated page test |
| S1.5-02 | Search a time when Banyan is free | The Banyan row shows its photo | Live check |

Verify: Search any free time: every room row shows a photo of the room.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/epic-find-the-right-room.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md

