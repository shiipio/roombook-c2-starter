---
id: 6
type: bug
title: 'A room for exactly 8 is missing from "8 or more"'
parent: "epic-find-the-right-room"
covers: ["E01-REQ-01"]
invariants: ["INV-1"]
context: []
after: [1]
refined: true
hitl: false
risk: low
severity: P2
---

# A room for exactly 8 is missing from "8 or more"

## Description

A search for 8 people does not list Banyan, which seats exactly 8. E01-REQ-01 says rooms whose capacity is equal to or greater than the number shall be listed.

## Reproduction

1. Open Find a room as any user.
2. Choose a day with no bookings, 10:00 to 11:00, People 8. Press Search.
3. Actual: Kampong and Raffles. Expected: Banyan, Kampong and Raffles.

Environment: `npm start`, demo data, any user.

## Cause Hypothesis

The capacity comparison in the free-room search excludes rooms equal to the number (`app/booking.ts`, `freeRooms`).

## Acceptance Criteria

- **BUG-01 — Expected behavior:** WHEN a user searches for 8 people, RoomBook shall list Banyan (capacity 8).
- **BUG-02 — Regression tests:** WHEN the test suite runs, new regression tests shall fail without the fix and pass across affected cases.
- **BUG-03 — No-change proof:** IF the reproduction passes on current code, THEN the implementer shall record proof in `bug-room-for-exactly-8-missing-result.md` without editing this ticket file (superseding `BUG-01` and `BUG-02`).

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity.md
- result — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity-result.md

## Notes

- Decision (2027-01-12): Build wrong: the story and its verification table say Banyan must be listed; the tests did not try a room with exactly that capacity.
