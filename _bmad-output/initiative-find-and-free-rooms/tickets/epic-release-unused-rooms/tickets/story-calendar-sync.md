---
id: 5
type: story
title: "S2.5 Sync bookings to Outlook calendars"
parent: "epic-release-unused-rooms"
covers: ["E02-REQ-07"]
okrs: []
invariants: ["INV-1", "INV-2", "INV-3"]
context: []
after: [2]
refined: true
hitl: false
risk: high
---

# S2.5 Sync bookings to Outlook calendars

## Description

Put RoomBook bookings in **Outlook**, so people see bookings and releases in the calendar they already use.

- **What:** create, update and cancel an Outlook event for each booking.
- **Release:** the event title starts with "Released:".

## Requirements

- **E02-REQ-07 — Booker sees the release:** WHEN RoomBook releases a booking, RoomBook shall show the booking as Released on the booker's My bookings page.
- **S2.5-01 — Create event:** WHEN a user books a room, RoomBook shall create an event in the booker's Outlook calendar.
- **S2.5-02 — Update on release:** WHEN RoomBook releases a booking, RoomBook shall add "Released:" to the start of the Outlook event title.

## Invariants & Boundaries

- Binding invariants: `INV-1`, `INV-2`, `INV-3`
- Must not change: Bookings work when Outlook is unavailable.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| S2.5-01 | Priya books Banyan 10:00–11:00 | Outlook event on Priya's calendar | Live check with a test mailbox |
| S2.5-02 | The booking is released | Event title starts "Released:" | Live check |

Verify: Book a room: an Outlook calendar entry appears for the booker within 1 minute; when it is released, the entry shows Released.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/epic-release-unused-rooms.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md

