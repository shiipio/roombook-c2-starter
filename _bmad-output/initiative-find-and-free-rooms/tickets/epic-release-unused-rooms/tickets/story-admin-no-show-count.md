---
id: 4
type: story
title: "S2.4 Room admins see the no-show count per room"
parent: "epic-release-unused-rooms"
covers: ["E02-REQ-08", "E02-REQ-09"]
okrs: ["OKR-1", "OKR-3"]
invariants: ["INV-1", "INV-2", "INV-3"]
context: []
after: []
refined: true
hitl: false
risk: low
---

# S2.4 Room admins see the no-show count per room

## Description

Give Facilities the **numbers**: released and checked-in bookings per room, last 28 days.

- **Where:** the Rooms table on the Admin page.
- **Who:** room admins only, as in v1.

## Requirements

- **E02-REQ-08 (OKR-1) — No-show count:** WHEN a room admin opens the Admin page, RoomBook shall show, for each room, the number of bookings released in the last 28 days.
- **E02-REQ-09 (OKR-3) — Check-in count:** WHEN a room admin opens the Admin page, RoomBook shall show, for each room, the number of bookings checked in in the last 28 days.

## Invariants & Boundaries

- Binding invariants: `INV-1`, `INV-2`, `INV-3`
- Must not change: The day view of bookings on the Admin page.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-08 | 3 Orchid bookings released in the last 28 days, 1 released 30 days ago | Orchid row shows 3 no-shows | Automated test |
| E02-REQ-09 | 5 Orchid bookings checked in in the last 28 days | Orchid row shows 5 checked in | Automated test |

Verify: As Mei Ling, open Admin: each room row shows a no-show count and a checked-in count for the last 28 days.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/epic-release-unused-rooms.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md

