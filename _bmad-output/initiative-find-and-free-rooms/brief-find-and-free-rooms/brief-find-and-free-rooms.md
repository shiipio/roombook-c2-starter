---
title: "Find the right room, and free the rooms nobody uses"
template: brief
label: "Product Brief"
version: 1.4.0
status: final
created: 2026-12-14
updated: 2026-12-15
sources:
  - docs/feature-request.md
  - docs/email-mr-tan.md
  - docs/prd-v1.md
  - docs/architecture.md
  - interview with Mei Ling Goh, 14 December 2026
---

# Find the right room, and free the rooms nobody uses

## Executive summary

RoomBook v1 stopped double bookings, but two new problems have replaced them. People cannot tell which free room fits their meeting, so they book the wrong one and move halfway through. And about 30% of booked rooms are never used, so the office looks full when it is not.

This change adds two things to RoomBook. Search gets filters for the number of people and the equipment needed, and shows each room's capacity and equipment. Bookings get a check-in: if nobody checks in soon after the start, RoomBook releases the room so someone else can book it.

The hard part is not the code, it is the rules. Facilities wants a strict 10-minute release; directors say their meetings often start late and must never be released. Many bookings are made by assistants for someone else, and some bookings last all day. The brief sets the outcome (no-shows down from about 30% to under 10%) and leaves these decisions as named open questions for the PRD.

## Problem

- **Wrong room booked.** v1 lists free rooms and their capacity, but not their equipment, and you cannot search for "8 people with a screen". People pick whatever is free. Mei Ling hears "I can't find a room for 8 with a screen" almost daily. A client presentation recently started in Kampong (no screen) and moved to Raffles after 20 minutes.
- **Rooms booked but empty.** Mei Ling counted every booked room 15 minutes after its start, over two weeks in November: roughly 30% of bookings were never used. Reasons: "just in case" bookings, meetings cancelled in Outlook but not in RoomBook, and people who forget.
- **Cost of the status quo.** Staff wait in corridors or take calls at their desks while booked rooms stand empty. Facilities spends time chasing room complaints. Pressure rises in February, when new hires join.

## Solution

1. **Find the right room.** On the search page, people say how many will attend and what equipment they need. RoomBook shows only the free rooms that fit, with each room's capacity and equipment. If nothing fits, it says so and suggests the nearest alternatives.
2. **Free the rooms nobody uses.** A booking can be checked in from shortly before its start. If nobody checks in within a set time after the start, RoomBook releases the room and it shows as free again. Room admins see how many no-shows each room has.

## What makes it different

- The alternative "do nothing" keeps the 30% waste and the daily complaints.
- Asking people to cancel unused bookings has not worked (that is the 30%).
- Check-in with automatic release is what other offices in the group already use, so staff who travel will recognise it.

## Who it serves

- **Staff who book rooms** (most of the office): want a room that fits, first time.
- **Facilities (Mei Ling Goh) and the office coordinator, the room admins:** want fewer complaints and evidence of which rooms go unused.
- **Directors (for example Mr Tan Wee Kiat):** want their meetings safe; they often arrive 10 to 15 minutes late from other meetings.
- **Executive assistants (for example Siti Rahman):** book rooms for their director, but often do not attend. *Who checks in for a meeting booked by an assistant?* (see Open questions)
- **HR and trainers:** book rooms for interview days and training (often 09:00 to 17:00), where people come and go and nobody "starts" the meeting on time.

## Success criteria

- **No-shows** (bookings never used) fall from about 30% (Mei Ling's November count) to **under 10%** within 4 weeks of release, measured as the share of bookings released by RoomBook.
- **Rooms that fit:** fewer meetings that change room after they start. Facilities logs these complaints from January; target: half of today's level.
- **No lost senior meetings:** zero meetings released while people are on their way, as reported to Facilities.
- **Adoption:** at least 80% of used bookings are checked in by week 4.

## Scope

**In:** filters for minimum number of people and for equipment; capacity and equipment in search results; a "no room matches" message with alternatives; check-in; automatic release of bookings nobody checks in; released slots shown as free; no-show counts for room admins.

**Out:** calendar (Outlook) integration, room photos or floor plans, reminders by email or chat, recurring bookings, other offices, changes to the v1 booking rules (R1 no double booking, R2 valid times).

## Constraints

- RoomBook pages stay plain HTML forms, like v1 (see `docs/architecture.md`).
- The office opens at 08:00; the first meetings of the day start then.
- Must be live before the February intake.

## Open questions (for the PRD)

1. **How long before a room is released?** Mei Ling wants 10 minutes, strictly. Mr Tan asks for directors' meetings never to be released. Options: one rule for everyone (10 minutes); a longer time for some meetings; a "do not release" option for named roles. *Owner: Mei Ling and Mr Tan, to agree.*
2. **Who can check in?** The booker, the person the room is booked for, or anyone attending? An assistant may book and not attend. *Owner: product team with Siti Rahman.*
3. **All-day bookings.** Should interview and training days be released if nobody checks in at the start? Probably not. What counts as all-day? *Owner: Mei Ling with HR.*
4. **The first meeting of the day.** When the doors open at 08:00, can people check in before their meeting starts? *Owner: Mei Ling.*
5. **How do we measure no-shows before and after?** Mei Ling's count is manual; after release, RoomBook can count released bookings. Are the two comparable? *Owner: product team.*

## Vision

If check-in works here, the same data can show which rooms are too big or too small for how they are used, and guide Facilities when the office is refitted.
