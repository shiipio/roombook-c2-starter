---
id: 8
type: bug
title: 'Rooms without a capacity disappear from filtered results'
parent: "epic-find-the-right-room"
covers: ["E01-REQ-07"]
invariants: ["INV-1"]
context: []
after: [1]
refined: true
hitl: false
risk: low
severity: P3
---

# Rooms without a capacity disappear from filtered results

## Description

Sentosa has no capacity set. With any number in People, Sentosa is not listed, although it may fit. Without People it is listed.

## Reproduction

1. Search 10:00 to 11:00 with no People: Sentosa is listed ("Not set").
2. Search again with People 2.
3. Actual: Sentosa is not listed. Expected (decision 2027-01-12): Sentosa is listed, marked "Not set".

Environment: `npm start`, demo data, any user.

## Cause Hypothesis

The free-room search compares capacity in SQL, and an empty capacity never passes the comparison (`app/booking.ts`, `freeRooms`).

## Acceptance Criteria

- **BUG-01 — Expected behavior:** WHEN a user searches with a number of people, RoomBook shall list a free room with no capacity set, marked "Not set".
- **BUG-02 — Regression tests:** WHEN the test suite runs, new regression tests shall fail without the fix and pass across affected cases.
- **BUG-03 — No-change proof:** IF the reproduction passes on current code, THEN the implementer shall record proof in `bug-rooms-without-capacity-disappear-result.md` without editing this ticket file (superseding `BUG-01` and `BUG-02`).

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity.md
- result — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity-result.md

## Notes

- Decision (2027-01-12): Requirement silent: neither the PRD nor S1.1 said what to do with a room whose capacity is not set. Mei Ling decided: show it, marked "Not set" (E01-REQ-07).
