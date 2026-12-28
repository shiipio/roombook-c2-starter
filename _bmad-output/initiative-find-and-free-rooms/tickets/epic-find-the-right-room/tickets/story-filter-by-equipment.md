---
id: 2
type: story
title: "S1.2 Filter rooms by equipment"
parent: "epic-find-the-right-room"
covers: ["E01-REQ-02"]
okrs: ["OKR-2"]
invariants: ["INV-1"]
context: ["_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/mockups/search-with-filters.html"]
after: [1]
refined: true
hitl: false
risk: low
---

# S1.2 Filter rooms by equipment

## Description

Add **Screen**, **Video** and **Whiteboard** tick boxes to the Find a room page.

- **Where:** the search form on Find a room and the free-room search.
- **What changes:** ticked items remove every room that lacks one of them.
- **Works with S1.1:** People and equipment combine.

## Requirements

- **E01-REQ-02 — Equipment:** WHEN a user ticks one or more equipment items (screen, video, whiteboard) and searches, RoomBook shall list only free rooms that have every ticked item.

## Invariants & Boundaries

- Binding invariants: `INV-1`
- Must not change: The People filter from S1.1.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-02 | People = 8, Screen ticked | Banyan, Raffles listed; Kampong not listed | Automated page test |
| E01-REQ-02 | Screen, Video and Whiteboard ticked | Raffles only | Automated page test |
| E01-REQ-02 | Nothing ticked | Equipment does not limit the results | Automated page test |

Verify: Search for 8 people with Screen ticked: Banyan and Raffles are listed; Kampong is not.

## References

- parent — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/epic-find-the-right-room.md, section Requirements
- prd — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
- design — _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/ux-epic-find-the-right-room/mockups/search-with-filters.html
