---
title: Context, memory and architectures
description: What the model sees, what to remember between chats, and which multi-step design fits.
sidebar:
  order: 3
---

Context is what the model sees on one call. As it grows, cost rises and quality can fall even inside the window. Facts in the middle of a long context are often used worst.

| Policy | Keeps | Loses |
| --- | --- | --- |
| Full history | Everything, until the window fills | Nothing yet, at the highest cost |
| Windowing | The last few turns | Earlier constraints |
| Trimming tool results | The conversation, with shorter old results | Detail, and often the prompt cache |
| Compaction | A summary of older turns | Whatever the summary drops |

The deciding test: does the policy keep what the user stated as a constraint? Windowing can silently drop "do not change the payment service" from ten turns ago.

Trimming and windowing both change the prefix, so they can break prompt caching.

## Long-term memory

Long-term memory persists between conversations. Store stable preferences and facts that have a known end, each with a kind, a subject, an expiry, and a reason. Do not store one-off task details. Resolve relative dates when you write. A memory records what was true when it was written. When a tool disagrees, the tool wins.

Keyword search is cheap and exact. Embedding search finds rewordings and also near-misses. Letting a model read a small index can be more accurate, and the cost grows with the store.

## Architectures

| Design | Fits when | Main risk |
| --- | --- | --- |
| Single agent | A small task with few tools | Wanders or reads the wrong source |
| Lead with sub-agents | Several independent lookups | More cost. A sub-agent knows only what its task says |
| Plan, then execute | Multi-step work with a checkable plan | A wrong plan, and no adaptation when a step fails |
| Router | Clear categories, some needing a person or a refusal | The rules must cover every category |
| Handoff | A specialist should take over the conversation | Less to audit, because no reason is logged |

A router returns a decision and a reason that your code acts on. A handoff passes the conversation to another agent. Prefer the router when some categories must go to a person.

Irreversible actions, such as sending, paying, deleting, or failing over, need a person to approve the exact action, after hard rules pass in code. The approval screen shows the action itself, not the model's summary of it.

## Triage a failed run

Walk backwards from the symptom to the first wrong item.

| Root cause | The first wrong item is |
| --- | --- |
| Context | A right value that was dropped, or sent and ignored |
| Memory | A stale or wrong memory that won a conflict it should have lost |
| Architecture | A needed value that never reached the agent that needed it |
| Poisoning | A value that was never true, and was then trusted |

Once a false value is in context, it can flow into answers, summaries, memory, and actions. Label where each value came from. Check tool output. Check memory writes. Require approval against an independent source before acting.

Next: [Self-check](/10-agents/self-check/).
