---
title: Cost per success and governance
description: Count the cost of a successful task, and write down who owns the controls.
sidebar:
  order: 3
---

The measure that matters is cost per successful task, not total spend. A cheaper model that fails more often can cost more per success.

```text
cost per successful task = total cost of all attempts / tasks completed successfully
```

Count every call, including retries, failed runs, and judge calls. A task counts as successful only if it meets your quality bar.

Usage-priced APIs charge by tokens. Reserved capacity and self-hosted hardware cost money by time. Count tokens before a call for planning. Record the provider's reported usage afterwards. Cached tokens sit inside the input total, so do not charge them twice.

| Cost control | Quality check it needs |
| --- | --- |
| Cheaper model | Quality, safety, and how often you fall back |
| Output limit | Truncation. With reasoning models the limit includes hidden reasoning |
| Step or retry limit | Completion rate, and what the user sees when work stops |
| Prompt caching | Reported cache hits, not assumed ones |
| Shorter input | Facts, sources, and constraints still survive |

Lowering the output limit can raise cost per success. Answers get cut off, tasks fail, and the retries cost more than the shorter calls saved.

A dashboard that shows zero cost may be using a model name the price catalogue does not recognise, or token counts that were never exported. Check one raw trace and reconcile against the invoice.

## Governance

Governance is who decides and who maintains each control. Assurance is the evidence that the controls work. Write both down before people rely on the system.

Define the use first. The same summary is low risk when a colleague reads it and high risk when it automatically triggers a refund.

Grounded is not the same as complete. Grounded means every claim is supported. Complete means nothing needed to act correctly is missing. A fully true summary can still mislead.

A release record lists each claim with its evidence and the versions it covers: application, prompt, model, tool policy, test set, rubric, reviewer, and date. Set pass criteria before testing.

Oversight works when the reviewer sees enough to judge, can say no, and has time. It fails when the screen shows only an amount, or when the queue overflows and the fallback is to send anyway. Name an owner in the organisation that deploys the system. The model vendor does not own your prompts, tools, data, or users.

Plan incident response in advance: contain, preserve evidence, investigate, recover, communicate. Re-review when the model, prompt, retriever, tool, permission rule, user group, language, or price changes.

Next: [Self-check](/11-safety-observability/self-check/).
