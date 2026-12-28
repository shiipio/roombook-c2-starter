---
title: "S2.2 Release the room if nobody checks in within 10 minutes"
ticket: 2
status: done
interactive: true
review: "medium"
baseline_revision: "97e28badacaaa82224cd818577f01768a4c88c8e"
---

# S2.2 Release the room if nobody checks in within 10 minutes: result

Built by Amelia (bmad-agent-dev) for the E01 and E02 release. A person checked it against its ticket and marked it `done`.

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| E02-REQ-03 | app/checkin.ts:66 | "a booking nobody checks in is released after 10 minutes" | PASS |
| E02-REQ-04 | app/checkin.ts:24 | "bookings of 4 hours or more are never released" | PASS |
| E02-REQ-07 | app/views/my.ts:22 | "a booking nobody checks in is released after 10 minutes" | PASS |
| OKR-1 | app/checkin.ts:90 | read weekly by Facilities | NOT VERIFIED: measured after release |
| INV-1 | app/booking.ts:112 | npm test | PASS |
| INV-2 | app/checkin.ts:66 | "a booking nobody checks in is released after 10 minutes" | PASS |
| INV-3 | app/checkin.ts:35 | "a cancelled booking is never released" | PASS |

Full suite: `npm test` → all passed.

## Review

- Level: medium (bmad-code-review, one pass).
- Verdict: approve.
- Coverage gaps: OKR rows are measured in production, after release.
