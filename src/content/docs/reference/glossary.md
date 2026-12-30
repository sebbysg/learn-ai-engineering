---
title: Glossary
description: Plain meanings for terms used across the learning site.
sidebar:
  order: 1
---

Short meanings for terms used in the lessons. The module pages are the fuller explanation.

| Term | Plain meaning |
| --- | --- |
| Ablation | Running the system with one part removed, to see what that part adds |
| Agent | A loop in which the model chooses the next tool call, and the harness decides what runs and when to stop |
| Attention | Each token rebuilds its meaning from a weighted mix of other tokens |
| Authorisation | Checking that this action is allowed for this user and task, using trusted application state |
| Baseline | A comparison point that tells you whether a score is good |
| Bronze, silver, gold | Raw data, cleaned data, and curated data ready for use |
| Chunk | A passage cut from a longer document before it is embedded |
| Cosine similarity | A comparison of vector direction, from opposite to the same direction |
| Cross-validation | Training several times, each time holding out a different fold |
| Embedding | A vector placed so that nearby means similar in the model's learned space |
| Faithfulness | Whether the answer's claims are supported by the retrieved passages |
| Golden set | A fixed set of inputs with expected answers, used to score a system |
| Gradient | How much the loss would change if one weight moved a little |
| Harness | The code around a model that validates, permits, runs, and stops tool calls |
| Holdout | A test set kept untouched until the final score |
| KV cache | Stored keys and values so generation does not recompute earlier tokens |
| Leakage | Information from the answer, or from the future, entering training or features |
| LoRA | A small trainable change beside a frozen model, used to adapt it cheaply |
| Overfitting | Doing well on training data and clearly worse on unseen data |
| Pipeline | Preprocessing and a model fitted together, so each fold fits its own preprocessing |
| Prompt injection | Text the system reads that tries to give the model new orders |
| Quantisation | Storing weights or cache values with fewer bits |
| RAG | Retrieval-augmented generation: find passages, then answer from them |
| Recall | Of the cases that were really positive, the share the system found |
| Regularisation | A penalty that discourages large weights or an overly flexible model |
| Span | One recorded operation inside a trace |
| Temperature | A setting that sharpens or flattens the next-token probabilities |
| Token | A learned piece of text. Billing and context limits count tokens |
| Trace | The linked record of everything one request did |
| Walk-forward validation | Train on the past, test on the next block, move forward, repeat |
| Workflow | A fixed sequence of steps chosen by code, not by the model |

If a term is missing, search the site. The lesson that introduces it is usually the better place to read next.
