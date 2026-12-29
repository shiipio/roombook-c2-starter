# Activity 7: Check the context, build one story, then review

## Part 1: Check the context (15 min)
**Branch:** `checkpoint/c2-cp3`. Open `AGENTS.md`.

| Check | Our answer |
|---|---|
| Are the product terms right? | |
| What does "check-in" mean here? Is it defined? | |
| What does "released" mean? Is it defined? | |
| Who should own this file? | |
| The guard rule from your trainer, added? | ☐ |

## Part 2: Build one story (30 min)

### First, 2 minutes: does the guard rule change the plan?
Save your own work first (`git add -A` and `git commit -m "context check"`). Then, on each branch below, start `claude`, press **Shift+Tab** until it says **plan mode**, and type:

```
On Find a room, make the results update straight away as I type the number of people, without pressing Search.
```

Read the plan, but don't approve it (press **Esc**, then type `/exit`).

| Branch | Does the plan add JavaScript? | Does it mention the guard rule? |
|---|---|---|
| `git switch checkpoint/c2-cp3` (no guard rule) | | |
| `git switch checkpoint/c2-cp4` (with the guard rule) | | |

### Then build S1.1
Go back to your own branch (`git switch team-blue`), or start one from checkpoint 4 (`git switch -c team-blue-2 checkpoint/c2-cp4`). Ask Amelia (`/bmad-agent-dev`) to build **S1.1 Filter by minimum capacity** from your own story and ACs.

- What did it ask you before building?
- Which files did it change?
- Does it follow the guard rule? ☐ Yes ☐ No:
- Does the filter work when you try it in the app?
- Status it reached: ☐ done (Amelia marks it done after her code review; you still accept it against the ACs in part 3)

## Part 3: Find what's wrong (45 min)
**Branch:** `checkpoint/c2-cp5`. S1.1 is built, with **3 defects**. Its story and ACs: `_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity.md`.

### By hand first (20 min, no AI)
Start the app (`npm start`) and test S1.1 against its acceptance criteria. Try the edges: exactly the number of seats, changing the date, a room with no capacity.

### Then ask the AI, and compare
```
We're QA for story S1.1, Filter by minimum capacity, which is built on this branch. Test it against the acceptance criteria in its story file, in the running app as well as the code, and list every defect you find. Don't fix anything.
```

- **Defects the AI found that we missed:**
- **Defects we found that the AI didn't:**

The AI is quick at finding defects. Deciding where each one came from, and what should change, is your job.

### Defect ticket (one per defect)
| Field | |
|---|---|
| Title | |
| Steps to reproduce | |
| Expected (quote the AC) | |
| Actual | |
| Where it came from | ☐ requirement wrong ☐ AC too weak ☐ requirement silent ☐ build wrong |
| What should change (requirement, AC, or code) | |

Copy the table for defects 2 and 3. Write each one clearly enough that an AI could act on it.
