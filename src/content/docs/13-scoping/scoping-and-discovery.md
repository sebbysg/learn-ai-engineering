---
title: Scoping and discovery
description: Separate the requested feature from the outcome, and keep facts apart from assumptions.
sidebar:
  order: 1
---

A request names a feature. A scope names an outcome and how you would notice it. Treat the feature as the client's guess about how to reach the outcome.

| The client asks for | The outcome behind it | How you would notice |
| --- | --- | --- |
| A tool that writes tender responses | More compliant bids from the same team | Bids per quarter, hours per bid, disqualifications |
| A chatbot for staff policies | Correct answers without queuing for the policy team | Time to answer, tickets, corrected answers |

## Seven parts of a scope

| Part | Question |
| --- | --- |
| Problem | What is going wrong today, in the business's words, with numbers? |
| Users | Who uses it and who is affected? |
| Value | What measurable outcome changes, from what baseline? |
| Boundaries | What is in, out, and later, and what may the system do on its own? |
| Evidence | What tests, data, and pass marks show it works? |
| Constraints | Time, budget, data access, privacy, approvals, people |
| Next decision | What will the sponsor decide with the evidence: proceed, narrow, investigate, or stop? |

Technology comes last. If you can describe the stack but not the baseline to beat, the project is not scoped.

Write "out of scope" down. Unwritten boundaries invite creep.

A proof of concept is a small, time-boxed build on real data that tests the riskiest assumption. A scope is agreed when the client can read it back and say that it is what they need.

## Discovery

The facts that change a scope are rarely volunteered.

1. Map the people: sponsor, daily users, legal, IT, and whoever owns data protection.
2. Walk through today's workflow: time per step, where work waits, what goes wrong.
3. Ask questions whose answers could change what you build.

Useful questions ask for examples, numbers, exceptions, data access, and ownership. "Show me the last difficult one" beats "would a chatbot help?"

For language-model systems, also ask for a few real inputs with outputs they would be proud of, one output they would never want, and what the system must never say or do.

Keep an evidence log with three columns: confirmed facts, assumptions, and open questions with an owner and a date. Do not fill a gap with an invented fact. Before you leave, read back the problem, the key facts, the open questions, and the next step.

Next: [Testable requirements and the approach ladder](/13-scoping/requirements-and-approach/).
