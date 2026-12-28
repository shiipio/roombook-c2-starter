---
title: "Find the right room, and free the rooms nobody uses: PRD addendum to RoomBook v1"
template: prd
label: "Initiative PRD"
version: 1.5.0
status: final
created: 2026-12-16
updated: 2026-12-17
sources:
  - _bmad-output/initiative-find-and-free-rooms/brief-find-and-free-rooms/brief-find-and-free-rooms.md
  - docs/prd-v1.md
  - docs/architecture.md
  - docs/feature-request.md
  - docs/email-mr-tan.md
companions:
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md
---

# Find the right room, and free the rooms nobody uses: PRD addendum to RoomBook v1

## Table of Contents

- [Problem and users](#problem-and-users)
- [OKRs](#okrs)
- [Scope and non-goals](#scope-and-non-goals)
- [Invariants](#invariants)
- [Shared nouns and seams](#shared-nouns-and-seams)
- [Journeys](#journeys)
- [Capabilities Matrix](#capabilities-matrix)
- [Epic map](#epic-map)
- [Deferred decisions and risks](#deferred-decisions-and-risks)

## Problem and users

This addendum changes RoomBook v1 (`docs/prd-v1.md`); it does not replace it. Everything in v1 stays true unless this document says otherwise. It builds on the feature brief (`brief-find-and-free-rooms.md`). The detailed, numbered requirements for each epic are in that epic's PRD (see Epic map).

People cannot find a room that fits their meeting, so they book the wrong room and move mid-meeting. About 30% of bookings are never used, so rooms look full when they are free. Facilities (Mei Ling Goh) feels both problems most: she takes the complaints.

| User | What they need from this change |
|---|---|
| Staff who book rooms | Find a free room that fits the number of people and has the right equipment |
| Assistants who book for someone else (for example Siti Rahman for Mr Tan) | Book a room for their director and check in for them, without attending |
| HR and trainers | Interview and training days are never released |
| Room admins (Facilities, office coordinator) | Unused bookings released automatically; a count of no-shows per room |
| Directors | Their meetings are not lost when they arrive late |

## OKRs

**Objective:** booked rooms are rooms in use, and people get the right room first time.

| ID | Measure | Baseline | Passable | Good | Excellent | How measured | Epics |
|---|---|---|---|---|---|---|---|
| OKR-1 | Share of bookings released as no-shows | ~30% (Facilities count, Nov 2026) | 15% | under 10% | under 5% | RoomBook: released bookings ÷ all bookings, read weekly by Facilities | E02 |
| OKR-2 | Meetings that change room after they start | "almost daily" (complaints to Facilities) | 25% fewer | 50% fewer | 75% fewer | Facilities complaint log, read monthly | E01 |
| OKR-3 | Share of used bookings that are checked in | none (new) | 60% | 80% | 95% | RoomBook: checked-in bookings ÷ bookings not released, weekly | E02 |

Counter-metric: complaints about rooms released while people were on their way (keeps OKR-1 honest). Target: zero.

## Scope and non-goals

- **In now:** search filters for people and equipment; capacity and equipment in results; "no room matches" with alternatives; check-in; automatic release of bookings nobody checks in; released time shown as free; no-show count per room for room admins.
- **Later:** reminders by email or chat (when RoomBook gets an email service); usage reports for the office refit.
- **Never in this initiative:** calendar (Outlook) integration, room photos or floor plans, other offices, logins.

| Part of RoomBook v1 | In this change |
|---|---|
| R1 No double booking | Stays as it is |
| R2 Valid times (08:00–20:00, 15-minute steps, not in the past) | Stays as it is |
| R3 Capacity | Changes: capacity becomes a search filter (E01) |
| Find a room page | Changes: filters and richer results (E01) |
| My bookings page | Changes: Check in button and booking status (E02) |
| Admin page | Changes: no-show count per room (E02) |
| Cancel a booking | Stays as it is |

## Invariants

- **INV-1 — No double booking:** RoomBook shall never hold two active bookings for the same room whose times overlap.
- **INV-2 — Not before the start:** IF a booking has not reached its start time, THEN RoomBook shall not release it.
- **INV-3 — Cancelled stays cancelled:** IF a booking is cancelled, THEN RoomBook shall not show it as checked in or released.

## Shared nouns and seams

| Noun | What it is | States | Record held by |
|---|---|---|---|
| Booking | One room for one time range on one day (v1) | booked, checked in, released, cancelled | RoomBook database |
| Booker | The person who made the booking (v1) | | RoomBook database |
| Host | The person a booking is for, when someone else booked it (for example Mr Tan, booked by Siti) | | RoomBook database |
| Check-in | The booker or the host confirming, on RoomBook, that the meeting is happening | | RoomBook database |
| Released booking | A booking RoomBook ended because nobody checked in; its time is free again | | RoomBook database |
| No-show | A booking that was released | | RoomBook database |
| Room | A meeting room with capacity and equipment (v1) | | RoomBook database |

```mermaid
stateDiagram-v2
  [*] --> booked
  booked --> checked_in: someone checks in
  booked --> released: nobody checks in in time
  booked --> cancelled: booker or room admin cancels
  checked_in --> [*]
  released --> [*]
  cancelled --> [*]
```

Seams: none. RoomBook has no outside systems; this change adds none.

## Journeys

- **UJ-1 — Priya gets a room for 8 with a screen.** Priya searches for tomorrow 10:00–11:00, 8 people, screen (E01). RoomBook lists only the rooms that fit, with capacity and equipment (E01). She books Banyan.
- **UJ-2 — An unused room goes back to the pool.** Jason books Orchid at 14:00 "just in case" and does not go. Nobody checks in, and RoomBook releases the booking (E02). At 14:20 Marcus searches, sees Orchid free and books it (E01, E02).
- **UJ-3 — Mei Ling sees where rooms go unused.** On the Admin page, Mei Ling sees the no-show count for each room over the last 4 weeks (E02).
- **UJ-4 — Siti checks in for Mr Tan.** Siti books Raffles for Mr Tan's 09:00 review and names him as the host (E02). At 09:03 she sees he is in the room and checks in from her desk (E02).

## Capabilities Matrix

| ID | Capability | Owning Epics | OKRs Moved |
|---|---|---|---|
| CAP-1 | Find a room that fits the meeting | E01 | OKR-2 |
| CAP-2 | Free the rooms nobody uses | E02 | OKR-1, OKR-3 |

## Epic map

### E01: Find the right room
- Owns CAP-1. Staff search by number of people and equipment, and see each room's capacity and equipment.
- Done when: a search for 8 people with a screen lists only free rooms that seat 8 or more and have a screen.
- Moves OKR-2. Needs nothing from E02.
- Saved for this epic: "If nothing fits, tell me what's nearest." (Mei Ling)
- Requirements: `prd-epic-find-the-right-room.md`.

### E02: Release unused rooms
- Owns CAP-2. Bookings can be checked in; bookings nobody checks in are released, and their time shows as free.
- Done when: a booking nobody checks in is released, and another person can book the room straight away.
- Moves OKR-1 and OKR-3. Released time must show in E01's search.
- Saved for this epic: "Interview days must not be released." (Mei Ling, interview)
- Requirements: `prd-epic-release-unused-rooms.md`.

Take E01 first: it is smaller, it changes only the search page, and it delivers the first complaint fixed.

## Deferred decisions and risks

| ID | Decision or question | Owner | Needed by |
|---|---|---|---|
| OQ-2 | How to compare Mei Ling's manual November count with RoomBook's released count | Product team | Before release |

- Decision (2026-12-17): every booking is released 10 minutes after its start if nobody checks in; bookings of 4 hours or more are never released; the booker or the host can check in from anywhere. Mei Ling Goh and Tan Wee Kiat agreed this on 17 December; Mr Tan's condition is that Siti can check in for him.
- Decision (2026-12-17): RoomBook v1 rules R1 and R2 stay unchanged, including 15-minute steps.

- **Risk:** staff do not know about check-in, and their rooms are released. *Action:* Facilities emails all staff before E02 goes live.
- **Risk:** the February intake arrives before E02 is ready. *Action:* E01 ships first and alone.
