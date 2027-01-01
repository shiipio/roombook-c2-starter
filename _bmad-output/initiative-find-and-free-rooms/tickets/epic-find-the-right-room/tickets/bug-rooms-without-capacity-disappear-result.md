---
title: "Rooms without a capacity disappear from filtered results"
ticket: 8
status: done
interactive: true
review: "medium"
baseline_revision: "2a3003f2a1bc045bc83ae84f9f5bc2eeeca2cdd2"
---

# Rooms without a capacity disappear from filtered results: result

Built by Amelia (bmad-agent-dev) for the E01 and E02 release. A person checked it against its ticket and marked it `done`.

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| E01-REQ-07 | app/booking.ts:122 | "rooms without a capacity stay in the results" (fails on the S1.1 build) | PASS |
| INV-1 | app/booking.ts:112 | npm test | PASS |

Full suite: `npm test` → all passed.

## Review

- Level: medium (bmad-code-review, one pass).
- Verdict: approve.
- Coverage gaps: OKR rows are measured in production, after release.
