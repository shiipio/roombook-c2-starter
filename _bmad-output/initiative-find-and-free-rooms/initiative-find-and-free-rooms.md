---
type: initiative
title: "Find the right room, and free the rooms nobody uses"
okrs: [OKR-1, OKR-2, OKR-3]
sources:
  - _bmad-output/initiative-find-and-free-rooms/brief-find-and-free-rooms/brief-find-and-free-rooms.md
  - _bmad-output/initiative-find-and-free-rooms/prd-find-and-free-rooms/prd-find-and-free-rooms.md
  - docs/prd-v1.md
  - docs/feature-request.md
  - docs/email-mr-tan.md
companions:
  - _bmad-output/initiative-find-and-free-rooms/prd-find-and-free-rooms/prd-find-and-free-rooms.md
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md
risk: medium
---

# Find the right room, and free the rooms nobody uses

## Description

This initiative changes RoomBook v1 so that staff find a free room that fits their meeting first time, and bookings nobody uses go back to being free. It adds people and equipment filters to search, check-in, automatic release of bookings nobody checks in, and no-show counts for room admins. Everything in RoomBook v1 (`docs/prd-v1.md`) stays true unless the initiative PRD says otherwise.

## Outcome

Staff get the right room on the first search and booked rooms are rooms in use, with no-shows down from about 30% to under 10% of bookings.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Children |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | Share of bookings released as no-shows | ~30% (Facilities count, Nov 2026) | 15% | under 10% | under 5% | RoomBook: released bookings ÷ all bookings, read weekly by Facilities | E02 |
| OKR-2 | Meetings that change room after they start | "almost daily" (complaints to Facilities) | 25% fewer | 50% fewer | 75% fewer | Facilities complaint log, read monthly | E01 |
| OKR-3 | Share of used bookings that are checked in | none (new) | 60% | 80% | 95% | RoomBook: checked-in bookings ÷ bookings not released, weekly | E02 |

Counter-metric: complaints about rooms released while people were on their way. Target: zero.

## Capabilities

| ID | Capability / Workstream | Owning Children | OKRs Moved |
| --- | --- | --- | --- |
| CAP-1 / E01 | Find a room that fits the meeting: staff search by number of people and equipment, and see each room's capacity and equipment | epic-find-the-right-room | OKR-2 |
| CAP-2 / E02 | Free the rooms nobody uses: bookings can be checked in; bookings nobody checks in are released, and their time shows as free | epic-release-unused-rooms | OKR-1, OKR-3 |

## Invariants

- **INV-1 — No double booking:** RoomBook shall never hold two active bookings for the same room whose times overlap.
- **INV-2 — Not before the start:** IF a booking has not reached its start time, THEN RoomBook shall not release it.
- **INV-3 — Cancelled stays cancelled:** IF a booking is cancelled, THEN RoomBook shall not show it as checked in or released.

## Done when

- A search for 8 people with a screen lists only free rooms that seat 8 or more and have a screen (E01).
- A booking nobody checks in is released, and another person can book the room straight away (E02).
- The Admin page shows released and checked-in counts per room for the last 28 days, read weekly by Facilities; OKR-1 and OKR-3 read as ratios once the denominator question in Notes is settled.
- The Facilities complaint log is read monthly against the OKR-2 baseline after E01 ships.
- No test or demo case breaks INV-1, INV-2 or INV-3.

## Boundaries

- Non-goal: reminders by email or chat (later, when RoomBook gets an email service).
- Non-goal: usage reports for the office refit (later).
- Non-goal: calendar (Outlook) integration, room photos or floor plans, other offices, logins.
- Must not change: v1 rules R1 (no double booking) and R2 (valid times), and Cancel a booking.
- Tracer path: Priya searches 8 people + screen (E01) → Jason's unused Orchid booking is released (E02) → Marcus sees Orchid free in search and books it (E01 search, E02 release).

## References

- prd — _bmad-output/initiative-find-and-free-rooms/prd-find-and-free-rooms/prd-find-and-free-rooms.md, section Epic map
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md
- brief — _bmad-output/initiative-find-and-free-rooms/brief-find-and-free-rooms/brief-find-and-free-rooms.md
- prd — docs/prd-v1.md, section 5 Rules

## Notes

- Decision (2026-12-27): epics and stories adopted verbatim from the initiative PRD Epic map and the two epic PRD slice maps; E01 builds first and ships alone.
- Decision (2026-12-27): user asked Sofia to apply her recommendations on open questions; product and rule questions stay open for stakeholders, not answered by Sofia.
- Open question: OQ-1 — how long after the start a booking is released, and whether senior meetings get longer. Owner: Mei Ling Goh and Tan Wee Kiat. Blocks E02 story 2.
- Open question: OQ-2 — how to compare Mei Ling's manual November count with RoomBook's released count. Owner: product team. Needed before release.
- Open question: OKR-1 denominator — the Admin page shows counts only; no story shows "all bookings that reached their start time", so OKR-1 cannot be read from RoomBook as a ratio. Owner: product team.
- Parked: counter-metric (complaints about rooms released while people were on their way) — measured from the Facilities complaint log; no RoomBook story owns it.
- Source conflict: v1 R2 says rooms can be booked until 20:00, but `app/booking.ts` sets closing at 21:00 — logged as backlog bug "Rooms can be booked after 20:00".
- Assumption: E02 needs an architecture decision on how and when RoomBook releases a booking (the app has no scheduler) and on the table change; offered to Winston (architect) in a fresh chat.
- Source conflict: journey UJ-1 (Priya searches 10:00–11:00 and books Banyan) does not fit the demo data, where Banyan, Kampong and Raffles are booked then; stories check against 17:00–18:00 instead. The PRD is left as it is.
