---
title: "S2.1 Check in from 5 minutes before to 10 minutes after the start"
ticket: 1
status: done
interactive: true
review: "medium"
baseline_revision: "6fe6db7459028304282b3fef1caebcb77e15b540"
---

# S2.1 Check in from 5 minutes before to 10 minutes after the start: result

Built by Amelia (bmad-agent-dev) for the E01 and E02 release. A person checked it against its ticket and marked it `done`.

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| E02-REQ-01 | app/checkin.ts:42 | "the Check in button shows from 5 minutes before to 10 minutes after the start" | PASS |
| E02-REQ-02 | app/checkin.ts:47 | "the booker checks in", "someone else cannot check in" | PASS |
| E02-REQ-10 | app/checkin.ts:31 | "the first meeting of the day can check in until 08:15" | PASS |
| E02-REQ-11 | app/views/book.ts:39 | "the host sees the booking and can check in" | PASS |
| OKR-3 | app/checkin.ts:90 | read weekly by Facilities | NOT VERIFIED: measured after release |
| INV-1 | app/booking.ts:112 | npm test | PASS |
| INV-2 | app/checkin.ts:66 | "the Check in button shows from 5 minutes before to 10 minutes after the start" | PASS |
| INV-3 | app/checkin.ts:35 | "a cancelled booking is never released" | PASS |

Full suite: `npm test` → all passed.

## Review

- Level: medium (bmad-code-review, one pass).
- Verdict: approve.
- Coverage gaps: OKR rows are measured in production, after release.
