# Activity 7: Check the context, build one story, then review (90 min)

## Part 1: Check the context, then add the guard rule (15 min)
**Branch:** checkpoint 3:

```
git switch checkpoint/c2-cp3
git status
```

`git status` should say *nothing to commit, working tree clean*. If it lists `AGENTS.md`, type `git restore AGENTS.md`: you need checkpoint 3 without the guard rule for the first test below.

Open `AGENTS.md` (or ask Claude Code to show it to you).

| Check | Our answer |
|---|---|
| Are the product terms right? | |
| What does "check-in" mean here? Is it defined? | |
| What does "released" mean? Is it defined? | |
| Who should own this file? | |
| The guard rule, added and committed? | ☐ |

### Before you add the rule: what does the AI plan? (2 min)
Start `claude`, press **Shift+Tab** until it says **plan mode** (on Windows, if Shift+Tab doesn't switch, press **Alt+M**), and type:

```
On Find a room, make the results update straight away as I type the number of people, without pressing Search.
```

Read the plan, but don't approve it (press **Esc**, then type `/exit`). Fill in the first row:

| Branch | Does the plan add JavaScript? | Does it mention the guard rule? |
|---|---|---|
| `checkpoint/c2-cp3`, before you add the rule | | |
| `checkpoint/c2-cp4` (with the guard rule), in part 2 | | |

### Add the guard rule
Start `claude` again and type:

```
Add this rule to the Policy section of AGENTS.md: "Every page must work as plain HTML forms. Do not add JavaScript." Change nothing else.
```

Check the change in `AGENTS.md`, type `/exit`, then save it on your checkpoint 3:

```
git add AGENTS.md
git commit -m "Add the guard rule"
```

Now `git status` should say *nothing to commit*, and that your branch is *ahead of 'origin/checkpoint/c2-cp3' by 1 commit*: that's your rule, saved on your laptop. Git may also suggest `git push`: ignore it. In this course you never push.

## Part 2: Build one story (30 min)

### First, 2 minutes: the plan with the guard rule
Switch to checkpoint 4, which has the guard rule, and run the same test:

```
git switch checkpoint/c2-cp4
```

Start `claude`, press **Shift+Tab** until it says **plan mode**, and type the same prompt:

```
On Find a room, make the results update straight away as I type the number of people, without pressing Search.
```

Read the plan, but don't approve it (press **Esc**, then type `/exit`). Fill in the second row of the table in part 1. Which result surprised you?

### Then build S1.1
Go back to checkpoint 3. It has checkpoint 3's stories and your guard rule:

```
git switch checkpoint/c2-cp3
```

Ask Amelia to build S1.1 from the story file on this branch (`_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity.md`):

```
/bmad-agent-dev Build S1.1 Filter rooms by minimum capacity from its story file on this branch and its acceptance criteria.
```

- What did it ask you before building?
- Which files did it change?
- Does it follow the guard rule? ☐ Yes ☐ No:
- Does the filter work when you try it in the app?
- Status Amelia gave the story: ☐ built ☐ something else: ______

**Built is Amelia's status. Done is yours:** a person marks a story done after checking it against its acceptance criteria. You do that in part 3.

When she's finished, save the build:

```
git add -A
git commit -m "S1.1 built"
```

If `git commit` says *nothing to commit*, Amelia has already committed it.

Fast groups: build S1.2, the equipment filter, the same way.

## Part 3: Find what's wrong (45 min)
**Branch:** `git switch checkpoint/c2-cp5`. If the app is running, stop it (Ctrl+C). S1.1 is built on this checkpoint, with **3 defects**. Its story and ACs: `_bmad-output/initiative-find-and-free-rooms/tickets/epic-find-the-right-room/tickets/story-filter-by-minimum-capacity.md`.

### By hand first (20 min, no AI)
Start the app (`npm start`) and test S1.1 against each of its acceptance criteria.

### Then ask the AI, and compare
```
We're QA for story S1.1, Filter rooms by minimum capacity, which is built on this branch. Test it against the acceptance criteria in its story file, in the running app as well as the code, and list every defect you find. Don't fix anything.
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
