---
id: 1
type: bug
title: "Rooms can be booked after 20:00"
parent: none
covers: []
invariants: []
context:
  - app/booking.ts
  - tests/rules.test.ts
  - docs/prd-v1.md
after: []
refined: false
hitl: false
risk: low
severity: P3
---

# Rooms can be booked after 20:00

## Description

RoomBook v1 rule R2 says rooms can be booked from 08:00 until 20:00. RoomBook accepts bookings that end at 21:00 and offers 20:15–21:00 in the time lists. RoomBook must refuse any booking that ends after 20:00.

## Reproduction

1. On `HEAD` of `po/find-and-free-rooms-backlog` (2026-12-27), run the R2 time check for 20:00–21:00: it is accepted, with no error.
2. The time lists end at 21:00 instead of 20:00.
3. An existing test asserts the last time slot is "21:00", so the test suite passes with the defect.

Expected: 20:00–21:00 is refused with the opening-hours message, and the last time slot is 20:00.

## Cause Hypothesis

The closing time in the booking rules is set to 21:00, and the test that checks the time slots was written to match it rather than v1 R2.

## Acceptance Criteria

- **BUG-01 — Expected behavior:** WHEN someone books a room for a time that ends after 20:00, RoomBook shall refuse the booking with the opening-hours message.
- **BUG-01 — Last slot:** RoomBook shall offer 20:00 as the last time in the From and To lists.
- **BUG-01 — Still accepted:** WHEN someone books 19:00–20:00, RoomBook shall accept the booking.
- **BUG-02 — Regression tests:** WHEN the test suite runs, new regression tests shall fail without the fix and pass across affected cases.
- **BUG-03 — No-change proof:** IF the reproduction passes on current code, THEN the implementer shall record proof in `bug-rooms-can-be-booked-after-20-00-result.md` without editing this ticket file (superseding `BUG-01` and `BUG-02`).

## References

- prd — docs/prd-v1.md, section 5 Rules, R2 Valid times only

## Notes

- Decision (2026-12-27): filed as a separate backlog bug; outside initiative-find-and-free-rooms.
- Open question: confirm with Mei Ling Goh that 20:00 is still the closing time, since the code may reflect a later change nobody wrote down.
