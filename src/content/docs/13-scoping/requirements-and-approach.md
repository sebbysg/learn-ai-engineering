---
title: Testable requirements and the approach ladder
description: Write requirements someone else can check, then climb only as far as the requirement forces.
sidebar:
  order: 2
---

A requirement is specific enough that someone else could check whether it was met. For each priority requirement, state the input, the expected output, the check with a pass mark, and the owner.

Functional requirements say what the system does. Non-functional ones say how well, and within which limits: speed, cost, data location, access, traceability.

Input and output examples are the specification. Collect typical cases, hard cases, and cases that should be refused. They become the evaluation set.

Words that hide untestable requirements include accurate, fast, user-friendly, robust, secure, and seamless. Each needs a number, a test, and an owner.

Write acceptance criteria as rates across a test set. One case can pass or fail by chance when the output varies.

Example: on 40 held-out questions, at least 36 answers are correct and cite the right clause, and every question the documents do not cover is passed to a person.

## Feasibility

Most failed proofs of concept fail on ordinary things: scans nobody mentioned, a system with no way in, a privacy rule found late.

For every data source, record the owner, format, volume, freshness, access, sensitivity, and known problems. Look at real samples yourself, including the ugly ones. Check access early.

| Situation | Call |
| --- | --- |
| Data and access available in time | Proceed |
| Only a sample, and the full scope cannot be tested in time | Narrow to the riskiest part, and name the access dependency |
| Not yet known | Investigate with a short, time-boxed check |
| No data and no way to test | Stop, or rethink |

A demo on three hand-picked examples is not evidence of feasibility.

## The approach ladder

Start at the bottom and climb only as far as each requirement forces you. For every rung above the first, write why a lower one would not do.

| Rung | What it is | Fits when |
| --- | --- | --- |
| 1 | Plain software: rules, lookups, forms, queries | The steps can be written down |
| 2 | A trained classifier | Plenty of trustworthy labels and stable answers |
| 3 | A single model call | Varied language where rules break |
| 4 | A workflow of calls and code in a fixed sequence | The steps are known |
| 5 | Retrieval plus generation | Answers must come from specific, changing documents |
| 6 | A tool-using agent | The path truly varies and flexibility measurably helps |

If the documents for a request are short and known in advance, put them in the prompt. Retrieval earns its place when the collection is too large, changes often, or needs access filtering.

If a sponsor asks for a fashionable architecture, ask what problem it should solve, then show the ladder for their requirements.

## Designing the whole system

The model is a small box. Most of the work sits around it: ingestion, retrieval, prompts, tools, checks on output, human review, actions, and logging.

Use tiers of autonomy. Act alone on confident low-risk cases. Suggest in the middle band. Hand over when unsure or when the stakes are high. Do not ask the model how confident it is. Set thresholds on the evaluation set.

On an architecture diagram, name each box by its job. "Call the model to extract fields into JSON" is a better box than "LLM". Every arrow should say what it carries.

Next: [System design building blocks](/13-scoping/system-design-blocks/).
