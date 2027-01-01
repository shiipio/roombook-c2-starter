---
title: "S2.3 Released time shows as free in search"
ticket: 3
status: done
interactive: true
review: "medium"
baseline_revision: "5914ec948683563126c55e9a75ccf3db9fa81045"
---

# S2.3 Released time shows as free in search: result

Built by Amelia (bmad-agent-dev) for the E01 and E02 release. A person checked it against its ticket and marked it `done`.

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| E02-REQ-05 | app/booking.ts:106 | "released time is free and bookable" | PASS |
| E02-REQ-06 | app/booking.ts:68 | "released time is free and bookable" | PASS |
| INV-1 | app/booking.ts:112 | npm test | PASS |
| INV-2 | app/checkin.ts:66 | npm test | PASS |
| INV-3 | app/checkin.ts:35 | "a cancelled booking is never released" | PASS |

Full suite: `npm test` → all passed.

## Review

- Level: medium (bmad-code-review, one pass).
- Verdict: approve.
- Coverage gaps: OKR rows are measured in production, after release.
