# Activity 9: Close the loop (45 min)

**Goal:** turn evidence from after the release into changes to requirements, stories and tests.
**Branch:** `git switch checkpoint/c2-cp6`. Open `docs/evidence/`.

## 1. Start the retrospective, then split the evidence
First start the retrospective, so it runs while you read:

```
/bmad-retrospective Run the retrospective for epic-release-unused-rooms using the evidence in `docs/evidence/`.
```

While it runs, **each person reads one evidence file**, then tells the group what it says (2 minutes each). The retrospective may finish before you do; read your file anyway.

| Evidence file | Who reads it | What it says, in one line |
|---|---|---|
| `incident-report.md` | | |
| `support-tickets.md` | | |
| `usage-metrics.csv` (see `README.md` for the columns) | | |
| `user-feedback.md` | | |

## 2. Trace each finding
Compare what you found with the retrospective's answer.

| Finding (incident, ticket, metric, feedback) | Traces back to (requirement, AC, assumption, design decision) | What should change |
|---|---|---|
| | | |
| | | |
| | | |
| | | |

## 3. Tell Sofia what changed (`/bmad-agent-po`)
Pick one finding from your table, and type:

```
/bmad-agent-po This changed after release: <one finding>. What are my options?
```

Sofia may refuse to write new stories until someone makes a decision, for example about which bookings may be released. Good: that's a person's call. Decide it as a group, with one of you playing Mei Ling and one Mr Tan, then tell her the decision.

| Option Sofia proposed | Chosen? | Why |
|---|---|---|
| | | |
| | | |

Remember: finished stories aren't rewritten. Changes become new stories, with the decision logged.

## 4. One new rule for `AGENTS.md`
The retrospective may propose changes to several files, written as code. Pick one rule and write it in plain words.

- The rule:
- Which mistake it prevents next time:
- Approved by:
