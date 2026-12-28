---
title: "S1.1 Filter rooms by minimum capacity"
ticket: 1
status: built
interactive: true
review: "medium"
baseline_revision: "225bfa697b6785d0320f17cf089f37d90a25c1ce"
---

# S1.1 Filter rooms by minimum capacity: result

Built by Amelia (bmad-agent-dev). Status `built`: a person checks it against the story and marks it `done`.

## Changes

- `app/booking.ts`: `freeRooms()` takes an optional `minPeople` and limits the rooms in SQL.
- `app/pages.ts`: the Find a room page reads a `people` value and passes it on.
- `app/views/find.ts`: a People field in the search form; the results heading names the number of people.
- `tests/capacity-filter.test.ts`: 4 new page tests.

Diff: prod +23/-8 | tests +39/-0

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| E01-REQ-01 | app/booking.ts:111, app/booking.ts:115, app/pages.ts:69 | `npm test` (tests/capacity-filter.test.ts: "the filter hides rooms that are too small", "a large group only sees big rooms") | PASS: rooms that seat too few people are not listed |
| E01-REQ-05 | app/pages.ts:69 | "no People filter lists every free room" | PASS: all 6 rooms listed with People empty |
| E01-REQ-06 | app/booking.ts:111 | not run | NOT VERIFIED: no timing check on a course laptop yet; local test suite runs in 0.2 s |
| S1.1-01 | app/views/find.ts:29 | "the People field is shown" | PASS: People field shown |
| OKR-2 | n/a (Facilities complaint log) | not run | NOT VERIFIED: measured monthly after release |
| INV-1 | app/booking.ts:119 (unchanged clash check) | `npm test` (28 tests) | PASS: booked rooms are still left out |

Full suite: `npm test` → type check clean, 28 passed.

## Review

- Level: medium (bmad-code-review, one pass).
- Verdict: approve.
- Coverage gaps: search response time (E01-REQ-06) not measured.
- Rejected findings: "use a number input with a default of 1": rejected, because an empty field must mean no filter (E01-REQ-05).

## Notes

- Ruling: an empty, zero or non-number People value means no filter - matches the Epic PRD edge-case table - cost if wrong: one line in `app/pages.ts`.
