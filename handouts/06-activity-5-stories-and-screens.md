# Activity 5: Epics, stories and screens (45 min)

**Goal:** slice the change into small, buildable stories, and see how they change the screens.
**Branch:** `checkpoint/c2-cp2-stories`. Sofia (`/bmad-agent-po`) has already broken the PRD into stories, so you can spend your time on the stories and the screens. Make your own branch from it first: `git switch -c team-blue checkpoint/c2-cp2-stories`.

## 1. Stories (Sofia's breakdown)
Sofia's story list for each epic is in its `tickets.toml` (one `[[entry]]` per story, with what it `covers`):

- E1: `_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/tickets.toml`
- E2: `_bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/tickets/tickets.toml`

Some stories also have a refined story file next to it (`story-*.md`), with full acceptance criteria. Edit the list down to **2 epics with 3–4 stories each**.

| Epic | Story (title in `tickets.toml`) | Traces to requirement (`covers`) | ACs written? | Small enough to build and check in one sitting? |
|---|---|---|---|---|
| E1 Find the right room | | | | |
| | | | | |
| | | | | |
| | | | | |
| E2 Release unused rooms | | | | |
| | | | | |
| | | | | |
| | | | | |

## 2. Screens (designers lead: `/grill-with-ui`)
Run it on each changed screen, click through the prototype, and give feedback until it fits.

| Screen | What the prototype shows | Missing (an AC needs it, the screen doesn't show it) | Invented (on screen, but no AC asks for it) |
|---|---|---|---|
| Find a room, with filters | | | |
| My bookings, with check-in | | | |

## 3. Before you finish
- Does every story point to a requirement?
- Is there any requirement with no story?
