---
title: "S1.2 Filter rooms by equipment"
ticket: 2
status: done
interactive: true
review: "medium"
baseline_revision: "5914ec948683563126c55e9a75ccf3db9fa81045"
---

# S1.2 Filter rooms by equipment: result

Built by Amelia (bmad-agent-dev) for the E01 and E02 release. A person checked it against its ticket and marked it `done`.

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| E01-REQ-02 | app/booking.ts:123 | "the equipment filter needs every ticked item" | PASS |
| E01-REQ-05 | app/pages.ts:84 | "no People filter lists every free room" (nothing ticked) | PASS |
| E01-REQ-06 | app/booking.ts:127 | live check: 20 searches, 8 people + screen + video, course laptop | PASS: slowest 0.09 s |
| OKR-2 | n/a (Facilities complaint log) | read monthly by Facilities | NOT VERIFIED: measured after release |
| INV-1 | app/booking.ts:112 | npm test | PASS |

Full suite: `npm test` → all passed.

## Review

- Level: medium (bmad-code-review, one pass).
- Verdict: approve.
- Coverage gaps: OKR rows are measured in production, after release.
