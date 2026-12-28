---
title: "RoomBook v1: Product Requirements"
version: 1.0
status: final
owner: Product team (Operations Systems)
approved_by: Mei Ling Goh, Facilities Manager
created: 2026-05-18
updated: 2026-06-22
---

# RoomBook v1: Product Requirements

## 1. Purpose

Staff book meeting rooms on a shared spreadsheet today. Double bookings happen every week, and nobody can see at a glance which room is free. RoomBook v1 replaces the spreadsheet with a small internal web app for our office's 6 meeting rooms.

**Goal for v1:** no more double bookings, and any member of staff can find and book a free room in under a minute.

## 2. Users and roles

| Role | Who | Can do |
|---|---|---|
| Staff | Everyone in the office | Find a free room, book it, see and cancel their own bookings |
| Room admin | Facilities (Mei Ling Goh) and the office coordinator | Everything staff can do, plus see every booking for a day and cancel any booking |

There are no passwords in v1. People choose who they are from a list. Single sign-on is out of scope for v1.

## 3. Rooms

The office has 6 rooms. Each room has a name, a capacity (the number of people it seats) and its equipment (screen, video conferencing, whiteboard). Facilities keeps this data up to date.

## 4. Screens

1. **Find a room.** Choose a date, a start time and an end time. RoomBook lists the rooms that are free for that whole time, with each room's capacity.
2. **Book.** Choose a free room, give the meeting a title, and confirm the date and times. Times are chosen in 15-minute steps.
3. **My bookings.** A list of my upcoming bookings, each with a Cancel button.
4. **Admin.** For room admins: all bookings for a chosen day, with a Cancel button on each, and the list of rooms.

## 5. Rules

### R1 No double booking
Two bookings for the same room must not overlap. A booking may start at the exact minute another one ends.

Acceptance criteria:
- Given Banyan is booked 10:00–11:00, when someone books Banyan 11:00–12:00, then the booking is accepted.
- Given Banyan is booked 10:00–11:00, when someone books Banyan 10:30–11:30, then the booking is refused and RoomBook says when the room is already booked.
- Given Banyan is booked 10:00–11:00, when someone books Orchid 10:00–11:00, then the booking is accepted.

### R2 Valid times only
A booking must start before it ends, use 15-minute steps, and sit within office hours: **rooms can be booked from 08:00 until 20:00**. A booking cannot start in the past.

Acceptance criteria:
- Given it is 08:30 today, when someone books a room for 08:00 today, then the booking is refused.
- When someone books 10:10–11:00, then the booking is refused (not a 15-minute step).
- When someone books 07:30–08:30, then the booking is refused (before 08:00).
- When someone books 19:00–20:00, then the booking is accepted.

### R3 Capacity (basic)
Search results show each room's capacity, so people can pick a room that fits their meeting.

Acceptance criteria:
- When someone searches for a free room, then each room in the results shows its capacity in people.

## 6. Non-functional requirements

- Runs on the office intranet; works in current Chrome, Edge and Safari.
- Pages work without any browser plug-ins.
- Data is backed up nightly by IT (outside the app).

## 7. Out of scope for v1

- Editing a booking (cancel and book again instead).
- Private meetings, recurring bookings, and calendar (Outlook) integration.
- Search filters (by size or equipment).
- Anything to do with rooms that are booked but not used.
- Logins and passwords.

## 8. Change log

| Date | Change |
|---|---|
| 2026-05-18 | First draft |
| 2026-06-22 | Approved by Mei Ling Goh; v1 built and released |
