# Incident report INC-2027-02: director's meeting released while in progress

| | |
|---|---|
| **Date of incident** | Tuesday 16 February 2027, 09:11 to 09:50 |
| **Reported by** | Tan Wee Kiat, Director, Operations (email to Facilities and the CIO, 10:20) |
| **Report written by** | Mei Ling Goh, Facilities Manager, with the product team |
| **Severity** | High: client-facing, senior stakeholder, loss of trust in auto-release |
| **Status** | Closed for the day; follow-up actions open (see below) |

## Summary

Mr Tan's quarterly review with an external client, Meridian Logistics, was booked in Raffles from 09:00 to 11:00 by his assistant, Siti Rahman, with Mr Tan named as the host. The meeting started on time with six people in the room, but nobody pressed Check in. RoomBook released the booking at 09:11. At 09:32 another member of staff saw Raffles as free, booked it from 09:45, and at 09:44 eleven people arrived at the door of the client meeting.

## Timeline

| When | What happened |
|---|---|
| Fri 12 Feb, 15:20 | Siti books Raffles for Tue 16 Feb, 09:00–11:00, "Quarterly review: Meridian Logistics", Booked for: Tan Wee Kiat. |
| Tue 16 Feb, 08:30 | Siti starts a half day of leave for a medical appointment. She plans to check in from her phone at 09:00. |
| 08:58 | Mr Tan, two colleagues and three guests from Meridian go into Raffles. The meeting starts at about 09:05. |
| 09:02 | Siti opens RoomBook on her phone. It does not load: RoomBook is only reachable on the office network. |
| 09:10 | Check-in closes. Nobody has checked in. |
| 09:11 | RoomBook releases the booking. Raffles shows as free from 09:15. |
| 09:32 | Marcus Lee searches for 14 people with a screen, 09:45–10:45. Raffles is the only room listed that seats 14 (Sentosa is listed too, capacity "Not set"). He books it for "Release 4.2 retrospective". |
| 09:44 | Marcus's team of eleven arrives at Raffles and finds the client meeting in progress. Marcus apologises; the team leaves. |
| 09:50 | Marcus's team moves to Kampong (no screen) and Banyan. |
| 10:20 | Mr Tan emails Mei Ling and the CIO: "This is exactly what I warned about in December. Please switch it off for directors." |
| 11:05 | Mei Ling cancels Marcus's booking from the Admin page. RoomBook has no way to undo a release. |
| 11:40 | Siti, back in the office, sees the booking as "Released at 09:11, nobody checked in" on My bookings. |

## What we know

- Mr Tan was the host of the booking and could have checked in. He says he did not know he was the host, or that check-in was needed: "Siti handles my rooms."
- The all-staff email on 29 January explained check-in for "the person who booked the room". It did not mention hosts.
- RoomBook sends nobody a message when a booking is about to be released or has been released.
- Check-in is only possible on My bookings, on the office network.
- RoomBook behaved as specified: the booking was 2 hours long, so it was not an all-day booking (4 hours or more), and nobody checked in within 10 minutes of the start.

## Impact

- A client meeting was interrupted in front of external guests.
- Mr Tan has asked for auto-release to be switched off for all directors' meetings.
- Two other directors forwarded the email to their assistants with "please make sure this never happens to us".

## Open questions for the retrospective

- Where did this come from: a requirement, an acceptance criterion, an assumption, or a design decision?
- What should change, and who decides?
- What would have caught it before release?
