# Activity 4: Gap hunt (60 min)

**Goal:** review AI-written requirements for a change, and make them testable.
**Branch:** `git switch checkpoint/c2-cp2` (you only read in this activity, so there's nothing to save).

Read three files, all in `_bmad-output/initiative-find-and-free-rooms/`:
- the PRD addendum: `prd-find-and-free-rooms/prd-find-and-free-rooms.md`
- epic 1's PRD: `tickets/epic-find-the-right-room/prd-epic-find-the-right-room/prd-epic-find-the-right-room.md`
- epic 2's PRD: `tickets/epic-release-unused-rooms/prd-epic-release-unused-rooms/prd-epic-release-unused-rooms.md`

To open them, see "Opening the course files" on the cheat sheet. Words like OKR, invariant, CAP and EARS are explained there too. Skip the block of diagram code (marked `mermaid`).

The three files have **6 gaps** between them. Aim to find **at least 4**; all six is a bonus.

## 1. By hand first (20 min, no AI)
Read the three files as a group. Types of gap to look for: ambiguous wording · a missing edge case · something that can't be measured · a conflict with the existing product · a missing user · an acceptance criterion that can't fail.

| # | Requirement ID | What's wrong | Type of gap | Our fix |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |

## 2. Then ask the AI, and compare
Ask John for Advanced Elicitation questions on the addendum:

```
/bmad-agent-pm Give us Advanced Elicitation questions on the PRD addendum and its two epic PRDs. We are reviewing it for gaps; our group decides what to change, so don't edit the files.
```

John asks a lot of questions (often 20 or more). Read the ones about your own gaps first, then skim the rest. He may briefly speak as other BMAD roles, such as Sofia; that's normal.

- **Gaps the AI pointed at that we missed:**
- **Gaps we found that the AI didn't:**
- **Which gaps matter most, and who decides the fix?**

The AI usually points at most of the gaps, but not always all of them. **Your group decides** which matter and what the fix is.

## 3. QA: rewrite the 3 weakest acceptance criteria
| Requirement ID | Given… | When… | Then… | Could it fail? How? |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
