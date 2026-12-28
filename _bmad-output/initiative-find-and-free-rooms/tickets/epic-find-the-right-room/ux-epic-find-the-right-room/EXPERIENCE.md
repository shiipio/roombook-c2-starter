---
title: "E01 Find the right room: screens"
sources:
  - _bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md
  - app/views/find.ts
status: draft
created: 2026-12-17
---

# E01 Find the right room: screens

Sketches by Sally (UX). They change one screen, **Find a room**. Everything else looks as it does in v1. Open the sketch in a browser: [mockups/search-with-filters.html](mockups/search-with-filters.html).

## Search with filters

Covers E01-REQ-01, E01-REQ-02, E01-REQ-03, E01-REQ-05.

- The search form keeps v1's Date, From and To, and adds **People** (a number) and three tick boxes: **Screen**, **Video**, **Whiteboard**.
- One **Search** button sends everything together, like v1. No filter is needed: an empty form searches as v1 did.
- The results table gets an **Equipment** column next to **Capacity**.
- The heading above the results repeats the search, for example "Free on Tue 12 Jan 2027, 10:00 to 11:00, 8 people or more, with a screen".

## No room matches

Covers E01-REQ-04.

- When nothing fits, the results area shows a grey box: **"No room matches."**
- Under it, "Nearest alternatives": up to 3 rows, each a room that fits at a nearby free time on the same day, with a Book button.
- If there are no alternatives, the box says so and suggests removing a filter.
