---
title: "E02 Release unused rooms: screens"
sources:
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md
  - app/views/my.ts
  - app/views/book.ts
status: draft
created: 2026-12-17
---

# E02 Release unused rooms: screens

Sketches by Sally (UX). They change **My bookings**, add one field to **Book**, and add two columns to the Rooms table on **Admin**. Open the sketch in a browser: [mockups/my-bookings-with-check-in.html](mockups/my-bookings-with-check-in.html).

## My bookings with check-in

Covers E02-REQ-01, E02-REQ-02, E02-REQ-07, E02-REQ-10, E02-REQ-11.

- Each booking gets a **Status** column: Booked, Checked in, or Released.
- A **Check in** button shows only while check-in is open (5 minutes before to 10 minutes after the start). Outside that window the row shows when check-in opens, for example "Check in from 09:55".
- Bookings made for me by someone else show "Booked by Siti Rahman". Bookings I made for someone else show "For Tan Wee Kiat". Both of us see the booking and either of us can check in.
- Released bookings are grey, with "Released at 10:11, nobody checked in". They have no buttons.

## Booked for

Covers E02-REQ-11.

- The Book page gets a **Booked for** list under the title: "Me" (the default) or any person in RoomBook.

## Admin counts

Covers E02-REQ-08, E02-REQ-09.

- The Rooms table on Admin gets two columns: **No-shows (28 days)** and **Checked in (28 days)**.
