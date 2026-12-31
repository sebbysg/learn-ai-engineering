---
title: Working with coding agents
description: Stay responsible for the requirement, write a bounded request, and review the diff.
sidebar:
  order: 6
---

An agent changes who performs some actions. It does not transfer responsibility for the requirement, the trade-offs, or the evidence. **Authorship** means owning the decisions and being able to maintain the result, not typing every character.

A good request has five parts:

1. **Outcome:** what should be true.
2. **Observable examples,** including invalid ones.
3. **Constraints:** versions, style, what must not change.
4. **Evidence:** which checks to run and show.
5. **Boundary:** what not to touch.

Durable context, such as commands and vocabulary, belongs in a project instruction file like `AGENTS.md`. The request carries the specific job.

Separate investigation from implementation with the verbs you choose: "Reproduce and explain the cause. Do not edit yet."

**Trust boundaries:** secrets, personal data, and confidential code never go into an unapproved tool. Text the agent reads, such as an issue, a web page, or a file, can carry instructions. Treat content as data, and keep a person approving destructive or outward-facing actions.

## Build it yourself

:::tip[Exercise: rewrite a weak request]
Rewrite: "Make the task parser more robust. Use best practices."
:::

<details>
<summary>Model answer</summary>

"Outcome: invalid commands never crash the program. Examples: `mark 99`, `mark abc`, `mark`, and an empty line each print a one-line message and leave tasks unchanged; `mark 2` still works. Constraints: Python 3.13, keep existing output text, no new dependencies. Evidence: add tests for the four invalid inputs, show each failing before your change, then run the full suite and `git status`. Boundary: only touch `parser.py` and its tests. First, read the parser and restate the current behaviour before editing."

</details>

## Misconceptions

- **"The agent said all checks passed, so they did."** Run them yourself, in a clean working tree.
- **"A bigger diff means more was done."** For a small feature, a large diff usually means unrelated edits. Ask which edits are essential and split the rest out.

<details>
<summary>Check yourself: an agent's patch passes all tests, but one test now contains the literal string from the sample input. Why is that a warning?</summary>

The behaviour may be hard-coded to the example rather than implementing the rule. Add a second, different example. If it fails, the code fits the sample, not the requirement.

</details>
