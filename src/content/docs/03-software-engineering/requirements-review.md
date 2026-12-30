---
title: Requirements, teamwork and review
description: User stories, acceptance examples, vertical slices, and merge request review.
sidebar:
  order: 5
---

Behaviour comes before structure. A requirement states an outcome a person can observe: "a person can mark task 2 done and see it when listing". "Create a `MarkCommand` class" is design arriving too early.

| Artefact | Question it answers | Shape |
| --- | --- | --- |
| User story | Who needs what, and why? | As a ..., I want ..., so that ... |
| Acceptance example | What observation shows success? | Given ..., when ..., then ... |
| Definition of done | What quality bar does every change meet? | Tests, checks, docs, review, integration |
| Issue | What agreed slice is ready to build? | Story, examples, boundaries, done checks |

**Slice vertically.** One small improvement through every layer (input, rule, storage, output) can be shown to a user. Building "all the models first" delays the first evidence until the end.

**A merge request is a review packet:** why (the issue), what (behaviour and boundaries), evidence (commands, output, pipeline), and where to look hardest (risks and questions). Review in the order need, correctness, tests, design, clarity. A useful comment gives an observation, its consequence, and a question or requested outcome.

## Build it yourself

:::tip[Exercise: turn a wish into an issue]
A stakeholder says: "Users should be able to see what's overdue." Write the user story, three acceptance examples, and two boundaries for the issue.
:::

<details>
<summary>Model answer</summary>

**Story:** As a borrower, I want to list my overdue loans, so that I can return them before fines grow.

**Examples:**

- Given a loan due yesterday, when I list overdue loans, then it appears with the days overdue.
- Given a loan due today, then it does not appear.
- Given no overdue loans, then I see "Nothing overdue" rather than an empty screen.

**Boundaries:** fines are out of scope for this issue; the grace period is zero days until the policy is agreed.

The "due today" example matters most. It forces the team to agree the boundary instead of each developer guessing.

</details>

## Misconceptions

- **"The user story is the contract."** It starts a conversation. The acceptance examples are what make it testable.
- **"Acceptance criteria and definition of done are the same."** The first belongs to one story. The second applies to every change.

<details>
<summary>Check yourself: why does the team rule "the author never merges their own merge request" matter more when coding agents write much of the code?</summary>

Agents raise the volume of plausible-looking change. A second person reviewing need, evidence, and design is the check that the output matches the requirement, not just the agent's own summary of it. Responsibility stays with people even when typing does not.

</details>
