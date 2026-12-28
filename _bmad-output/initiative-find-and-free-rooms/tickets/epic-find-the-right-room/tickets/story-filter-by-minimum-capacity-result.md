---
title: "S1.1 Filter rooms by minimum capacity"
ticket: 1
status: done
interactive: true
review: "medium"
baseline_revision: "ef6f50abaf2aba2af84cd8f48e52ab773277ce56"
---

# S1.1 Filter rooms by minimum capacity: result

Built by Amelia (bmad-agent-dev) for the E01 and E02 release. A person checked it against its ticket and marked it `done`.

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| E01-REQ-01 | app/booking.ts:121 | "rooms that seat exactly that many are included" | PASS |
| E01-REQ-05 | app/pages.ts:82 | "no People filter lists every free room" | PASS |
| E01-REQ-06 | app/booking.ts:127 | live check: 20 searches, 8 people + screen + video, course laptop | PASS: slowest 0.09 s |
| S1.1-01 | app/views/find.ts:54 | "the People field is shown" | PASS |
| OKR-2 | n/a (Facilities complaint log) | read monthly by Facilities | NOT VERIFIED: measured after release |
| INV-1 | app/booking.ts:112 | npm test | PASS |

Full suite: `npm test` → all passed.

## Review

- Level: medium (bmad-code-review, one pass).
- Verdict: approve.
- Coverage gaps: OKR rows are measured in production, after release.
