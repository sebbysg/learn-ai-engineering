---
title: Error analysis and model judges
description: Group failures from notes, then calibrate a judge against people.
sidebar:
  order: 2
---

Categories chosen in advance find only what they name. Start from the failures themselves.

1. Rate the answers and write a free-form note on each failure.
2. Group the notes into failure modes and count them.
3. Match each mode to a fix: retrieval, prompt, checks, or data.
4. Label a slice by mode and re-run only that slice to test a fix cheaply.

Look at slices before you believe the average. A stable overall score can hide one slice getting worse.

## A model as a judge

A judge is a model grading another model's output. It can read meaning that code cannot. It is also a system that needs evaluating against human labels.

Read agreement in two parts. Overall agreement hides where the judge errs. Agreement on the answers people failed matters most, because a lenient judge lets bad answers through. Compare the judge with how often two people agree. A judge cannot be expected to beat that ceiling.

| Trap | Guard |
| --- | --- |
| No pass threshold | Set it explicitly |
| Unstable verdicts | Repeat runs on a sample and measure the variance |
| Length bias | Test a padded version of the same answer |
| Position bias | Grade one answer at a time, or swap the order |
| Self-preference | Prefer a judge from a different model family, checked against people |
| Instructions inside the graded output | Treat the output as untrusted data |
| A vague rubric | One criterion, named levels, reasoning before the score |

If verdicts differ by one answer between runs, that is variance. Re-running until the number looks right is tuning to noise.

## A worked agreement check

50 answers labelled by people: 40 pass and 10 fail. Judge A agrees on 44, all 40 passes but only 4 of the 10 fails. Judge B agrees on 43: 34 of 40 passes and 9 of 10 fails. Judge A looks better overall and would let 6 bad answers through. When a missed failure is the costly error, Judge B is the safer choice.

Next: [Benchmarks, text metrics and release decisions](/09-evaluation/benchmarks-and-release/).
