---
title: "E01 Find the right room: Epic PRD"
template: prd-epic
label: "Epic PRD"
version: 1.2.0
status: final
created: 2026-12-16
updated: 2027-01-12
sources:
  - _bmad-output/initiative-find-and-free-rooms/prd-find-and-free-rooms/prd-find-and-free-rooms.md
  - docs/prd-v1.md
  - app/booking.ts
  - app/views/find.ts
---

# E01 Find the right room: Epic PRD

## Table of Contents

- [Context](#context)
- [Journeys and flows](#journeys-and-flows)
- [Requirements](#requirements)
- [Rules, edge cases and failure modes](#rules-edge-cases-and-failure-modes)
- [Instrumentation](#instrumentation)
- [Changes to the parent](#changes-to-the-parent)
- [Chunky story slice map](#chunky-story-slice-map)
- [Open questions](#open-questions)

## Context

Parent: [initiative PRD](../../../prd-find-and-free-rooms/prd-find-and-free-rooms.md). Objective: staff find a free room that fits their meeting on the first search. Owns CAP-1. Moves meetings that change room (OKR-2 -> Good). Binding: No double booking (INV-1). Out for this epic: anything about check-in or release (E02), room photos, floor plans.

Today (v1) the Find a room page asks for a date, start and end, and lists every free room with its capacity. It has no filters and does not show equipment.

## Journeys and flows

**E01-UJ-1 — Priya gets a room for 8 with a screen.**
1. Priya opens Find a room and chooses a day next week with no bookings yet, 10:00 to 11:00.
2. She enters 8 people (E01-REQ-01) and ticks Screen (E01-REQ-02).
3. RoomBook lists Banyan (8, screen, whiteboard) and Raffles (20, screen, video, whiteboard), each with capacity and equipment (E01-REQ-03).
4. She books Banyan.

**E01-UJ-2 — Nothing fits.** Marcus needs a room for 12 with video at 09:00, and Raffles is booked. RoomBook says no room matches and suggests the nearest alternatives (E01-REQ-04).

## Requirements

- **E01-REQ-01 — Minimum people:** WHEN a user enters a number of people and searches, RoomBook shall list only free rooms whose capacity is equal to or greater than that number.
  - *Acceptance:* a search for 8 people lists Banyan (8), Kampong (10) and Raffles (20) when they are free, and does not list Merlion (4) or Orchid (6).
- **E01-REQ-02 — Equipment:** WHEN a user ticks one or more equipment items (screen, video, whiteboard) and searches, RoomBook shall list only free rooms that have every ticked item.
  - *Acceptance:* a search for 8 people with Screen ticked lists Banyan and Raffles when they are free, and does not list Kampong.
- **E01-REQ-03 — Room details in results:** RoomBook shall show each listed room's capacity and equipment in the search results.
  - *Acceptance:* the Banyan row shows "8 people" and "screen, whiteboard".
- **E01-REQ-04 — No room matches:** IF no free room matches the search, THEN RoomBook shall say "No room matches" and list up to 3 nearest alternatives.
  - *Acceptance:* with Raffles booked 09:00–10:00, a search for 12 people with video at 09:00 shows "No room matches" and at least one alternative.
- **E01-REQ-05 — Filters are optional:** IF a user sets no filters, THEN RoomBook shall list every free room, as in v1.
  - *Acceptance:* a search with no filters lists the same rooms as v1 did.
- **E01-REQ-06 — Search response time:** WHEN a user searches with any combination of filters, RoomBook shall show the results page within 1 second.
  - *Acceptance:* Given the demo data and the app running on a course laptop, when a user searches for 8 people with Screen and Video ticked, then the results page loads within 1 second in 19 of 20 tries.
- **E01-REQ-07 — Rooms with no capacity set:** WHEN a user searches with a number of people, RoomBook shall keep rooms whose capacity is not set in the results, marked "Not set". *(added 2027-01-12 after the S1.1 review)*
  - *Acceptance:* Given Sentosa has no capacity set and is free, when a user searches for 8 people, then Sentosa is listed with "Not set".
- **E01-REQ-08 — Search keeps the filters:** WHEN RoomBook shows search results, RoomBook shall show the search form with the same date, times, number of people and equipment the user searched with. *(added 2027-01-12 after the S1.1 review)*
  - *Acceptance:* Given a user searched for 8 people with Screen ticked, when they change only the date and search again, then the search still uses 8 people and Screen.

## Rules, edge cases and failure modes

| Case | What RoomBook does |
|---|---|
| Number of people is 0, negative or not a number | Ignores it and searches without a people filter |
| Number of people is more than any room seats (over 20) | Shows "No room matches" with alternatives (E01-REQ-04) |
| All three equipment items ticked | Only Raffles qualifies |
| Search time is outside opening hours | v1 message, unchanged |

## Instrumentation

OKR-2 is measured outside RoomBook, from the Facilities complaint log (monthly). No RoomBook events are needed for this epic.

## Changes to the parent

None.

## Chunky story slice map

| Story | Outcome | Journey beats |
|---|---|---|
| S1 Filter by people | Staff can search for rooms that seat at least N people | E01-UJ-1 steps 1–2 |
| S2 Filter by equipment | Staff can search for rooms with a screen, video or whiteboard | E01-UJ-1 step 2 |
| S3 Room details in results | Results show capacity and equipment | E01-UJ-1 step 3 |
| S4 No room matches | An empty search suggests alternatives | E01-UJ-2 |

**100% REQ Coverage Matrix**

| ID | Story |
|---|---|
| E01-REQ-01 | S1 |
| E01-REQ-02 | S2 |
| E01-REQ-03 | S3 |
| E01-REQ-04 | S4 |
| E01-REQ-05 | S1, S2 |
| E01-REQ-06 | S1, S2 |
| E01-REQ-07 | Bug 1.8 |
| E01-REQ-08 | Bug 1.7 |
| INV-1 | S1–S4 (search never offers a booked room) |

## Open questions

- **E01-OQ-1:** what counts as "nearest" for alternatives: the same room at another time, or another room at the same time? Owner: Mei Ling. Needed before S4. Blocks E01-REQ-04. *Settled 2026-12-17 (Mei Ling Goh): the rooms that match, at the nearest free times on the same day; see the epic's Notes.*
