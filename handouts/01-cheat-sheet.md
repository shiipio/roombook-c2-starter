# Course cheat sheet

## The loop
**Clarify → Plan → Build and verify → Learn and adjust.** The spec, not the chat, is the source of truth. A person approves at every handoff.

## BMAD roles (type these in Claude Code)
| Role | Command | Writes | You approve |
|---|---|---|---|
| Front door | `/bmad` | Asks what you need, sends you to the right role | |
| Mary, analyst | `/bmad-agent-analyst` | Feature brief | The brief |
| John, product manager | `/bmad-agent-pm` | PRD addendum, numbered requirements | The requirements |
| Sofia, product owner | `/bmad-agent-po` | Epics and stories, each tracing to a requirement | The story list |
| Sally, UX designer | `/bmad-agent-ux-designer` | Flows and screens | The screens |
| Amelia, developer | `/bmad-agent-dev` | Builds one story, reviews it, marks it **done** | Accepting it against the ACs |
| Retrospective | `/bmad-retrospective` | What we learned from an epic | Changes to team rules |

**Other tools:** `/bmad-deep-recon` investigates a question and cites its sources. `/grill-with-ui` questions your assumptions in the browser and can build a clickable prototype. `/bmad status` checks the setup.

**No BMAD at work?** Use plan mode in Claude Code: ask for a plan, save it as a file, approve it, let it build, then review the result against the plan.

## Checkpoint branches
If you fall behind, or something goes wrong, switch to the checkpoint and carry on:
```
git switch checkpoint/c2-cp2      # switch to checkpoint 2
git switch -c my-work             # start your own branch from there
```
| # | Checkpoint | Used in |
|---|---|---|
| 0 | Starting point: the app, its docs, the request emails | Setup, Activities 2–3 |
| 1 | Feature brief | Activity 3 debrief |
| 2 | PRD addendum | Activity 4 |
| 2-stories | PRD addendum plus Sofia's stories (`tickets.toml`) | Activity 5 |
| 3 | Epics and stories | Activities 6–7 |
| 4 | House rules (`AGENTS.md`) | Activity 7 |
| 5 | Story S1.1 built | Activity 7, part 3 |
| 6 | Released, with 4 weeks of evidence | Activity 9 |

The branch name is `checkpoint/c2-cp` plus the number in the first column, for example `checkpoint/c2-cp2-stories`.

## Writing an acceptance criterion
**Given** a situation, **when** someone acts, **then** this must be true. Check: *could it fail?* If not, it isn't testing anything.

## Ask yourself at every handoff
- What did the AI assume?
- Whose side did it take?
- Who is missing?
- Does it match what was asked, no more and no less?
