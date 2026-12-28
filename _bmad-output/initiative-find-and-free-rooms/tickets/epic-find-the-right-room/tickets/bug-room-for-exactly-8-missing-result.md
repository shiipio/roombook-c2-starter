---
title: "A room for exactly 8 is missing from \"8 or more\""
ticket: 6
status: done
interactive: true
review: "medium"
baseline_revision: "97e28badacaaa82224cd818577f01768a4c88c8e"
---

# A room for exactly 8 is missing from "8 or more": result

Built by Amelia (bmad-agent-dev) for the E01 and E02 release. A person checked it against its ticket and marked it `done`.

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| E01-REQ-01 | app/booking.ts:122 | "rooms that seat exactly that many are included" (fails on the S1.1 build) | PASS |
| INV-1 | app/booking.ts:112 | npm test | PASS |

Full suite: `npm test` → all passed.

## Review

- Level: medium (bmad-code-review, one pass).
- Verdict: approve.
- Coverage gaps: OKR rows are measured in production, after release.
