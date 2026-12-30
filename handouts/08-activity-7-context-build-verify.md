# Activity 7: Check the context, build one story, then review

## Part 1: Check the context, add the guard rule (15 min)
**Branch:** your group's build branch, made from checkpoint 3 (use your group's name):

```
git switch checkpoint/c2-cp3
git switch -c team-blue-build
```

Open `AGENTS.md` (or ask Claude Code to show it to you).

| Check | Our answer |
|---|---|
| Are the product terms right? | |
| What does "check-in" mean here? Is it defined? | |
| What does "released" mean? Is it defined? | |
| Who should own this file? | |
| The guard rule, added and saved on our branch? | ☐ |

**Add the guard rule.** In Claude Code, type:

```
Add this rule to the Policy section of AGENTS.md: "Every page must work as plain HTML forms. Do not add JavaScript." Change nothing else.
```

Check the change in `AGENTS.md`, then save it on your branch:

```
git add AGENTS.md
git commit -m "Add the guard rule"
```

Now `git status` must not list `AGENTS.md`. If it does, the rule would follow you to checkpoint 3 in part 2 and spoil the comparison. **Never commit to a `checkpoint/...` branch.**

## Part 2: Build one story (30 min)

### First, 2 minutes: does the guard rule change the plan?
Run the same prompt on the two branches below: checkpoint 3 has no guard rule, checkpoint 4 has it. For each one: type its `git switch` command in the terminal, start `claude`, press **Shift+Tab** until it says **plan mode**, and type:

```
On Find a room, make the results update straight away as I type the number of people, without pressing Search.
```

Read the plan, but don't approve it (press **Esc**, then type `/exit`).

| Branch | Does the plan add JavaScript? | Does it mention the guard rule? |
|---|---|---|
| `git switch checkpoint/c2-cp3` (no guard rule) | | |
| `git switch checkpoint/c2-cp4` (with the guard rule) | | |

Which result surprised you?

### Then build S1.1
Go back to your build branch. It has checkpoint 3's stories and your guard rule:

```
git switch team-blue-build
```

Ask Amelia to build S1.1 from the story file on your branch (`_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity.md`):

```
/bmad-agent-dev Build S1.1 Filter by minimum capacity from its story file on this branch and its acceptance criteria.
```

- What did it ask you before building?
- Which files did it change?
- Does it follow the guard rule? ☐ Yes ☐ No:
- Does the filter work when you try it in the app?
- Status Amelia gave the story: ☐ built ☐ something else: ______

**Built is Amelia's status. Done is yours:** a person marks a story done after checking it against its acceptance criteria. You do that in part 3.

When she's finished, save the build on your branch (if `git status` lists any changes):

```
git add -A
git commit -m "S1.1 built"
```

Fast groups: build S1.2, the equipment filter, the same way.

## Part 3: Find what's wrong (45 min)
**Branch:** `git switch checkpoint/c2-cp5`, then stop the app (Ctrl+C) and start it again. S1.1 is built on this checkpoint, with **3 defects**. Its story and ACs: `_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity.md`.

### By hand first (20 min, no AI)
Start the app (`npm start`) and test S1.1 against each of its acceptance criteria.

### Then ask the AI, and compare
```
We're QA for story S1.1, Filter by minimum capacity, which is built on this branch. Test it against the acceptance criteria in its story file, in the running app as well as the code, and list every defect you find. Don't fix anything.
```

- **Defects the AI found that we missed:**
- **Defects we found that the AI didn't:**

The AI is quick at finding defects, though it may not call every one a defect. Deciding where each one came from, and what should change, is your job.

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
