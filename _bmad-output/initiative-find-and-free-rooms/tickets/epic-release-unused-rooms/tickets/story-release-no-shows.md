---
id: 2
type: story
title: "S2.2 Release the room if nobody checks in within 10 minutes"
parent: "epic-release-unused-rooms"
covers: ["E02-REQ-03", "E02-REQ-04", "E02-REQ-07"]
okrs: ["OKR-1"]
invariants: ["INV-1", "INV-2", "INV-3"]
context: ["_bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/ux-epic-release-unused-rooms/mockups/my-bookings-with-check-in.html"]
after: [1]
refined: true
hitl: false
risk: high
---

# S2.2 Release the room if nobody checks in within 10 minutes

## Description

**Release** bookings nobody checks in, so the room can be used.

- **When:** a booking with no check-in by 10 minutes after its start is released.
- **What people see:** the booker's My bookings shows it as "Released".
- **Never:** before the start (INV-2), a cancelled booking (INV-3), or a booking of 4 hours or more, such as an interview or training day (E02-REQ-04).

## Requirements

- **E02-REQ-03 — Release:** IF nobody checks in by 10 minutes after the start, THEN RoomBook shall release the booking.
- **E02-REQ-04 — All-day bookings:** WHERE a booking lasts 4 hours or more, RoomBook shall not release it.
- **E02-REQ-07 — Booker sees the release:** WHEN RoomBook releases a booking, RoomBook shall show the booking as Released on the booker's My bookings page.

## Invariants & Boundaries

- Binding invariants: `INV-1`, `INV-2`, `INV-3`
- Must not change: Check-in (S2.1).
- Must not change: Cancelled bookings stay cancelled.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-03 | 10:00 booking, no check-in; a page is opened at 10:10, then at 10:11 | Booked at 10:10; Released at 10:11 | Automated test with a fixed time |
| E02-REQ-03 | 10:00 booking checked in at 10:05 | Never released | Automated test |
| E02-REQ-04 | Kampong 09:00–13:00, no check-in; a page is opened at 12:00 | Still booked | Automated test with a fixed time |
| E02-REQ-07 | Jason's released 14:00 booking | Jason's My bookings shows "Released" | Automated page test |
| INV-3 | Booking cancelled at 09:00 for 10:00 | Never shown as released | Automated test |

Verify: Book a room starting now and do not check in; 11 minutes later My bookings shows the booking as Released.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/epic-release-unused-rooms.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md
- design — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/ux-epic-release-unused-rooms/mockups/my-bookings-with-check-in.html
