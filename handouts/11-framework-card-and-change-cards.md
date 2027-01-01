# Choosing a spec framework

## Comparison card
| | What it writes | Where a person reviews | Best fit |
|---|---|---|---|
| **Plain plan mode** (built into Claude Code) | A step-by-step plan | You approve the plan before it acts | Small, clear changes |
| **OpenSpec** | A change folder (proposal, tasks, spec changes), merged into living specs | You review the proposal | Changes where the specs must stay current |
| **GitHub Spec Kit** | A "constitution", then a spec, plan and tasks per feature | Clarify and analyze steps flag gaps for you | Well-defined new features |
| **BMAD** | Brief, PRD, epics and stories, built story by story | At each handoff between roles | Multi-epic features, several stakeholders |
| **Elephant-Goldfish Model (EGM)** | One design document, attacked by fresh reviewers | You approve the design after the cold review | A second opinion on a risky design |

**The habits that matter more than the tool:** the spec is the source of truth · a person approves at each handoff · someone reviews with fresh eyes · specs stay current after release · ceremony grows with risk.

---

## Change cards (cut along the lines)

**Card A:** Fix the mismatch: the docs say bookings end at 20:00, the app allows 21:00.

**Card B:** Add the equipment filter to room search (S1.2).

**Card C:** Deliver epic E1, *Find the right room*, as a whole.

**Card D:** Deliver epic E2, *Release unused rooms* (auto-release). It cancels people's bookings.

**Card E:** RoomBook v2 for all 5 offices, each with its own opening hours.

## Ceremony scale
Place each card, and name the human checkpoint you'd keep.

| plan mode | OpenSpec / Spec Kit | BMAD | + EGM cold review? |
|---|---|---|---|
| | | | |

| Card | Where we placed it | The checkpoint we'd keep |
|---|---|---|
| A | | |
| B | | |
| C | | |
| D | | |
| E | | |
