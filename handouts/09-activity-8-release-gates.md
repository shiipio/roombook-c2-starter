# Activity 8: Define the release gates (30 min)

**Goal:** decide what's checked automatically, when a person approves, and whether an AI release summary is good enough to approve from.

## Part 1: Risk matrix (15 min, by hand)
| Change | Automated checks only | Product owner signs off against the ACs | Wider approval (who?) | Tell users? |
|---|---|---|---|---|
| Change a button label | | | | |
| S1.1 capacity filter | | | | |
| E1 Find the right room | | | | |
| E2 Release unused rooms (auto-release) | | | | |
| Change the booking hours | | | | |

**When a check fails, or an AC is only partly met, who decides?**

## Part 2: Release summary checklist (15 min)
First, by hand: a release summary must contain:
- ☐ Stories and ACs covered
- ☐ Test results
- ☐ Known gaps
- ☐ What users will notice
- ☐ How to roll back
- ☐ (your own)
- ☐ (your own)

Then ask the agent (on `checkpoint/c2-cp5`, where part 3 of Activity 7 left you, or on your own checkpoint 3 with S1.1 built):

```
Write the release summary for S1.1.
```

Check it against your checklist:

| Question | Answer |
|---|---|
| Would you approve from it? | |
| What did it catch that you'd have missed? | |
| What's missing from it? | |
| What's overstated? | |
| What did you change: the prompt, or your checklist? | |
| Could Mei Ling or Mr Tan approve from it? What would you rewrite for them? | |
