---
id: 3
type: story
title: "S2.3 Released time shows as free in search"
parent: "epic-release-unused-rooms"
covers: ["E02-REQ-05", "E02-REQ-06"]
okrs: []
invariants: ["INV-1", "INV-2", "INV-3"]
context: []
after: [2, "1.1"]
refined: true
hitl: false
risk: medium
---

# S2.3 Released time shows as free in search

## Description

Make **released time bookable** again.

- **Where:** the free-room search on Find a room.
- **From when:** the next 15-minute step after the release (v1 rule R2).

## Requirements

- **E02-REQ-05 — Released time is free:** WHEN RoomBook releases a booking, RoomBook shall show the room as free in search for the rest of that booking's time.
- **E02-REQ-06 — Rebook from the release:** WHEN RoomBook releases a booking, RoomBook shall let staff book that room from the next 15-minute step after the release, following v1 rule R2.

## Invariants & Boundaries

- Binding invariants: `INV-1`, `INV-2`, `INV-3`
- Must not change: INV-1: a released booking never blocks, an active one always does.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-05 | Orchid 14:00–15:00 released at 14:11; search 14:15–15:00 | Orchid listed as free | Automated page test |
| E02-REQ-06 | Released at 10:11; book 10:15–11:00 | Booking accepted | Automated test |

Verify: Let a booking be released at 10:11, then search 10:15–11:00: the room is listed and can be booked.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/epic-release-unused-rooms.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md

