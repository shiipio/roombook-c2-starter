---
title: "S1.3 Show capacity and equipment in the results"
ticket: 3
status: done
interactive: true
review: "medium"
baseline_revision: "2a3003f2a1bc045bc83ae84f9f5bc2eeeca2cdd2"
---

# S1.3 Show capacity and equipment in the results: result

Built by Amelia (bmad-agent-dev) for the E01 and E02 release. A person checked it against its ticket and marked it `done`.

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| E01-REQ-03 | app/views/find.ts:30 | "results show capacity and equipment" | PASS |
| OKR-2 | n/a (Facilities complaint log) | read monthly by Facilities | NOT VERIFIED: measured after release |
| INV-1 | app/booking.ts:112 | npm test | PASS |

Full suite: `npm test` → all passed.

## Review

- Level: medium (bmad-code-review, one pass).
- Verdict: approve.
- Coverage gaps: OKR rows are measured in production, after release.
