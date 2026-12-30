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
| Amelia, developer | `/bmad-agent-dev` | Builds one story, reviews it, marks it **built** | Accepting it as **done** against the ACs |
| Retrospective | `/bmad-retrospective` | What we learned from an epic | Changes to team rules |

**Other tools:** `/bmad-deep-recon` investigates a question and cites its sources. `/grill-with-ui` questions your assumptions in the browser and can build a clickable prototype. `/bmad status` checks the setup.

**No BMAD at work?** Use plan mode in Claude Code: ask for a plan, save it as a file, approve it, let it build, then review the result against the plan.

## Branches: save points
A **branch** is a named version of the course project. Switching to a branch changes the files in your `roombook` folder to that version; the app and Claude Code then see those files.

The **checkpoint branches** are save points the whole class shares, one per stage. Always use these two steps: jump to the checkpoint, then make your group's own branch from it before you change anything.
```
git switch checkpoint/c2-cp2-stories   # 1. jump to the checkpoint
git switch -c team-blue-stories        # 2. your own branch from there (use your group's name)
```
- **Save your work** on your own branch: `git add -A`, then `git commit -m "what we did"`.
- **Which branch am I on?** `git branch --show-current`
- **Never commit to a `checkpoint/...` branch or `main`.** Other activities need them unchanged.
- **Git says your changes "would be overwritten"?** Save them on your own branch first, or throw them away with `git restore .` (this cannot be undone).
- **After switching,** stop the app (Ctrl+C) and start it again (`npm start`).

| # | Checkpoint | Used in |
|---|---|---|
| 0 | Starting point: the app, its docs, the request emails (the same as `main`) | Setup, Activities 2–3 |
| 1 | Feature brief | Activity 3 debrief |
| 2 | PRD addendum | Activity 4 |
| 2-stories | PRD addendum plus Sofia's stories (`tickets.toml`) | Activity 5 |
| 3 | Epics and stories | Activities 6–7 |
| 4 | House rules (`AGENTS.md`) with the guard rule | Activity 7 |
| 5 | Story S1.1 built | Activity 7, part 3 |
| 6 | Released, with 4 weeks of evidence | Activity 9 |

The branch name is `checkpoint/c2-cp` plus the number in the first column, for example `checkpoint/c2-cp2-stories`.

## Opening the course files
You never need to read code. To read a document:
- **Ask Claude Code**, for example *"Summarise docs/prd-v1.md for me"* or *"List the stories in this tickets.toml with their covers"*. It's the quickest way, and it can show you a requirement by its ID.
- **`.md` files** (documents) are plain text with formatting marks. To see them formatted, open them in VS Code (free) and press Ctrl+Shift+V (Mac: Cmd+Shift+V). Notepad and Mac Quick Look show the raw marks.
- **`.toml` files** (Sofia's story lists) are plain text: open them in any text editor or VS Code.
- **`.html` files** (prototypes and mockups) open in your browser: double-click them in File Explorer or Finder, or in the terminal type `start <file>` (Windows) or `open <file>` (Mac).
- Skip any block of code marked `mermaid`: it's the source of a diagram.

## Words in the requirements
- **OKR:** objective and key result, the measurable goal a change serves (for example OKR-1: no-shows under 10%).
- **Invariant (INV-1):** a rule that must stay true whatever changes (INV-1: never two active bookings for the same room at the same time).
- **CAP-1:** a capability the change needs. John maps each capability to an epic.
- **Requirement ID (E01-REQ-01):** epic 1, requirement 1. Every story lists the IDs it `covers`.
- **EARS:** a way to write a requirement: "WHEN something happens, the system SHALL do this."

## On Windows
- Stopping the app with Ctrl+C asks "Terminate batch job (Y/N)?": type **Y** and press Enter.
- If Shift+Tab doesn't switch Claude Code to plan mode, try **Alt+M**.

## Writing an acceptance criterion
**Given** a situation, **when** someone acts, **then** this must be true. Check: *could it fail?* If not, it isn't testing anything.

## Ask yourself at every handoff
- What did the AI assume?
- Whose side did it take?
- Who is missing?
- Does it match what was asked, no more and no less?
