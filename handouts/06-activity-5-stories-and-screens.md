# Activity 5: Epics, stories and screens (45 min)

**Goal:** slice the change into small, buildable stories, and see how they change the screens.
**Branch:** `checkpoint/c2-cp2-stories`. Sofia (`/bmad-agent-po`) has already broken the PRD into stories, so you can spend your time on the stories and the screens. Jump to the checkpoint (your fork has its own copy, so you work on it directly):

```
git switch checkpoint/c2-cp2-stories
```

Sofia sliced the PRD as it was **before your fixes** from Activity 4. As you go, check whether each of your fixes made it in.

## 1. Stories (Sofia's breakdown)
Sofia's story list for each epic is in its `tickets.toml` (one `[[entry]]` per story, with what it `covers`):

- E1: `_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/tickets.toml`
- E2: `_bmad-output/initiative-find-and-free-rooms/tickets/epic-release-unused-rooms/tickets/tickets.toml`

To read them, see "Opening the course files" on the cheat sheet. In each `[[entry]]`, read only three fields: `title` (the story), `covers` (the requirement IDs it traces to) and `verify` (how you'd check it). Ignore the rest (`hitl`, `refine`, `after`, `invariants` and so on). Some stories also have a refined story file next to the list (`story-*.md`), with full acceptance criteria.

**Your task:** Sofia gave 4 stories per epic. **Cut or merge one story in each epic**, and check that each story's `covers` really matches its title. Don't change the files: make your edits on paper, in the table below.

Sofia's titles are her own. Tomorrow's reference list numbers the stories S1.1, S1.2 and so on: her epic 1, story 1, "Filter by people", is **S1.1 Filter by minimum capacity**.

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
Run **one grill for both screens**:

```
/grill-with-ui the two screens that change: search with filters, and my bookings with check in
```

Click through the prototype it builds, and give feedback **at most twice** (each redraw takes 3–4 minutes). Remember its recommended options are the AI's opinions.

| Screen | What the prototype shows | Missing (an AC needs it, the screen doesn't show it) | Invented (on screen, but no AC asks for it) |
|---|---|---|---|
| Find a room, with filters | | | |
| My bookings, with check-in | | | |

## 3. Before you finish
- Does every story point to a requirement?
- Is there any requirement with no story?
- **For the debrief:** what did the prototype decide that no acceptance criterion asked for? Who agreed to it?

Save your work on this checkpoint and push it to your fork:

```
git add -A
git commit -m "Our stories and screens"
git push
```
