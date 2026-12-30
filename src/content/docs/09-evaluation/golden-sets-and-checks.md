---
title: Golden sets and checks
description: Build a fair test set, match the check to the output, and read a score against baselines.
sidebar:
  order: 1
---

An evaluation runs fixed inputs through your system and scores the outputs. It has three parts: the inputs, the checks, and the score.

## Two sets, two jobs

| Set | Used for | Rule |
| --- | --- | --- |
| Development set | Building and tuning prompts, checks, and judges | Look as often as you like |
| Holdout set | One final honest score | Run it once. If you tweak after seeing it, it is no longer a holdout |

Build the golden set by sampling, not by picking the easy cases. Then check coverage. Cross the dimensions you care about, such as question type, difficulty, language, and whether the question can be answered, and fill the empty cells. When some kinds matter more than their frequency, stratify so each kind has enough cases to measure. Split development and holdout the same way.

Quote counts with every rate. On 42 cases, each answer is worth about 2.4 points. "84% against 80%" may be two answers.

Expected answers come from the source document or a person who owns the policy, not from the system's own output. A figure copied from the system makes the check circular.

## Match the check to the output

| Output | Check |
| --- | --- |
| A label or a fixed refusal | Exact match |
| Must contain a figure or a name | Contains, or a pattern. A pattern proves the shape, not the right value |
| Structured data | Schema validation |
| Free text where meaning matters | A person, or a model used as a judge |

Code checks are cheap and repeatable, and they cannot see meaning. An answer can contain the right number and still drop a condition that changes the advice.

A refusal counter that matches one exact string will mark an honest refusal in other words as a failure.

## Baselines around the score

| Baseline | What it tells you |
| --- | --- |
| Trivial, such as always refuse or always the majority class | The floor the test mix alone produces |
| Ablation, with one part removed | How much that part carries |
| A human reference answer | Whether the checks reward content or only format |
| The current system | Whether the change is an improvement |

A policy bot scores 62% (26 of 42). An always-refuse dummy scores 14%, because 6 questions cannot be answered and refusing is correct for them. A human-written reference also scores 14%, for the opposite reason: it fails the format checks. With retrieval removed, the bot scores 0%. Retrieval is carrying the system. The checks over-reward format, so they need fixing before the human reference can serve as a ceiling.

Next: [Error analysis and model judges](/09-evaluation/error-analysis-and-judges/).
