---
id: 1
type: story
title: "S2.1 Check in from 5 minutes before to 10 minutes after the start"
parent: "epic-release-unused-rooms"
covers: ["E02-REQ-01", "E02-REQ-02", "E02-REQ-10", "E02-REQ-11"]
okrs: ["OKR-3"]
invariants: ["INV-1", "INV-2", "INV-3"]
context: ["_bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/ux-epic-release-unused-rooms/EXPERIENCE.md#my-bookings-with-check-in", "_bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/ux-epic-release-unused-rooms/mockups/my-bookings-with-check-in.html"]
after: []
refined: true
hitl: false
risk: medium
---

# S2.1 Check in from 5 minutes before to 10 minutes after the start

## Description

Let people **confirm a meeting is happening** with a Check in button on My bookings.

- **Who:** the booker, or the host when someone booked for them. The Book page gets a "Booked for" choice.
- **When:** from 5 minutes before the start to 10 minutes after it; for 08:00 bookings, until 08:15.
- **Where:** My bookings (`app/views/my.ts`); the booking shows "Checked in" afterwards.

## Requirements

- **E02-REQ-01 — Check-in window:** WHILE a booking is between 5 minutes before and 10 minutes after its start time, RoomBook shall show a Check in button for that booking on the My bookings page of its booker and of its host.
- **E02-REQ-02 — Check in:** WHEN the booker or the host presses Check in, RoomBook shall mark the booking as checked in.
- **E02-REQ-10 — First meeting of the day:** WHERE a booking starts at 08:00, when the office opens, RoomBook shall keep its check-in window open until 08:15 and release it only after 08:15.
- **E02-REQ-11 — Booked for someone else:** WHEN a user books a room, RoomBook shall let them choose a host from the list of people, and show the booking on the host's My bookings page.

## Invariants & Boundaries

- Binding invariants: `INV-1`, `INV-2`, `INV-3`
- Must not change: Cancel on My bookings.
- Must not change: v1 booking rules R1 and R2.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-01 | 10:00 booking; open My bookings at 09:54, 09:55, 10:10, 10:11 | No button, button, button, no button | Automated test with a fixed time |
| E02-REQ-02 | Booker presses Check in at 10:02 | Booking shows "Checked in" | Automated page test |
| E02-REQ-11 | Siti books Raffles for Tan Wee Kiat | Mr Tan's My bookings lists it, "Booked by Siti Rahman"; either can check in | Automated page test |
| E02-REQ-10 | 08:00 booking; open My bookings at 08:12 | Check in shown | Automated test with a fixed time |

Verify: Book a room for 5 minutes from now, choose a host, open My bookings as the host: Check in is shown; press it and the booking shows Checked in.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/epic-release-unused-rooms.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md
- design — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/ux-epic-release-unused-rooms/EXPERIENCE.md#my-bookings-with-check-in
- design — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/ux-epic-release-unused-rooms/mockups/my-bookings-with-check-in.html
