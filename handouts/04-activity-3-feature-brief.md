# Activity 3: From request to feature brief (45 min)

**Goal:** turn a stakeholder's request into a clear one-page feature brief.
**Branch:** `main`, as in Activity 2 (the same as `checkpoint/c2-cp0`). Read `docs/feature-request.md` and `docs/email-mr-tan.md`.

## 1. Interview Mei Ling (10 min)
Your trainer plays Mei Ling, the facilities manager. Two questions to start with; the rest are yours:
- What does a "no-show" cost you today?
- What would success look like in numbers?

Notes (you'll type these into Mary's prompt in step 3, so keep them short):

## 2. Get grilled (`/grill-with-ui`)
In Claude Code, type `/grill-with-ui Mei Ling's request` and answer its questions as a group, in the page it opens in your browser. Where your group disagrees, write it down. Those disagreements are what the brief has to settle.

Each question has a **recommended option**. That's the AI's opinion, not Mei Ling's: note which answers you took from it.

**After round 2, press Finish** (about 6 questions). That is enough for the brief, and it leaves time for Mary. The grill then saves its write-up in the `docs/` folder, in a file whose name ends in `-design.md`. Note the file name: Mary needs it.

| Question it asked | Our answer | Did we disagree? | Our answer, or its recommendation? |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

## 3. Draft the brief with Mary (`/bmad-agent-analyst`)
Type this in Claude Code as one message, with your grill file's name (for example `docs/mei-lings-request-design.md`) and your interview notes at the end. Mary only knows what you give her.

```
/bmad-agent-analyst Draft a feature brief for this change from docs/feature-request.md, docs/email-mr-tan.md, the grill write-up docs/<your grill file>-design.md and our interview notes. Keep it to one page. Our interview notes: <type your notes here>
```

Then check that the draft covers each part:

| Part of the brief | Covered? | Our edits |
|---|---|---|
| The problem, and who has it | | |
| Who is affected (all user groups) | | |
| The outcome we want, with a number | | |
| Constraints | | |
| Out of scope | | |
| Open questions for stakeholders | | |

## 4. Challenge it
- What did it assume?
- Whose side did it take, Mei Ling's or Mr Tan's?
- Who is missing?
- Which of its decisions came from the grill's recommended option, not from you or Mei Ling?
- Look at the brief's status line near the top. Who approved it?

**Would your group sign this off?** ☐ Yes ☐ Not yet, because:

## 5. Save your work
Make your group's own branch and save your brief, grill write-up and recon report on it (use your group's name):

```
git switch -c team-blue-brief
git add -A
git commit -m "Our feature brief"
```

The next activities start from the trainer's checkpoints, not from your own files, so the whole class works on the same version. Keep yours to compare.
