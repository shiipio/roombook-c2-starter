---
id: 7
type: bug
title: 'The people filter resets when the date changes'
parent: "epic-find-the-right-room"
covers: ["E01-REQ-08"]
invariants: ["INV-1"]
context: []
after: [1]
refined: true
hitl: false
risk: low
severity: P3
---

# The people filter resets when the date changes

## Description

After a search with People set, the People field is empty again. If the user changes the date and searches again, the new search has no people filter, and too-small rooms appear.

## Reproduction

1. Search 10:00 to 11:00 with People 8.
2. Change the date and press Search.
3. Actual: People is empty and Merlion (4) is listed. Expected: People is still 8.

Environment: `npm start`, demo data, any user.

## Cause Hypothesis

The search form does not fill the People field from the last search (`app/views/find.ts`).

## Acceptance Criteria

- **BUG-01 — Expected behavior:** WHEN RoomBook shows search results, the People field shall show the number the user searched with.
- **BUG-02 — Regression tests:** WHEN the test suite runs, new regression tests shall fail without the fix and pass across affected cases.
- **BUG-03 — No-change proof:** IF the reproduction passes on current code, THEN the implementer shall record proof in `bug-people-filter-resets-result.md` without editing this ticket file (superseding `BUG-01` and `BUG-02`).

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity.md
- result — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity-result.md

## Notes

- Decision (2027-01-12): AC weak: S1.1's only check on the field was that it is shown (S1.1-01); nothing said it keeps its value. Added E01-REQ-08.
