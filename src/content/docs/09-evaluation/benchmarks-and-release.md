---
title: Benchmarks, text metrics and release decisions
description: What public benchmarks and overlap metrics can say, and how to separate unequal errors.
sidebar:
  order: 3
---

## Benchmarks

Shared tests such as MMLU, GSM8K, and HumanEval make models comparable. They are useful for a shortlist and dangerous as a decision. They may not resemble your task, they may have leaked into training data, and they saturate as models improve. Your own labelled set decides.

## Text overlap metrics

| Metric | Built for | Core idea |
| --- | --- | --- |
| BLEU | Translation | Precision of matching word sequences, with a brevity penalty |
| ROUGE | Summarisation | Overlap with a reference, leaning towards recall |
| Word error rate | Speech recognition | Edits needed to reach the reference |
| Perplexity | Language models | How surprised the model is by a text |

Overlap metrics measure wording, not meaning. "The bear is cute" loses marks against "the bear is sweet". They suit large test sets with fixed references. They are a poor judge of whether one answer is correct.

For a summary task, list what each summary must contain, such as the incident, the impact, the cause, and the action. Check those points with a calibrated judge. Use ROUGE, if at all, as a cheap signal that wording has drifted.

## Unequal errors

Errors are not equal. For a triage system that either replies automatically or routes to a person, an automatic reply to a sensitive case is the unsafe direction. Routing a routine message to a person is safer and more costly. Count those separately. An overall pass rate mixes them.

Whether a system may act without review is a release decision for a person. Make it on holdout results and the unsafe-error count, not on the overall pass rate. The engineer's job is to present those numbers with counts and baselines.

"92% accuracy" is not enough to approve automation. It does not say which errors make up the other 8%.

Next: [Self-check](/09-evaluation/self-check/).
