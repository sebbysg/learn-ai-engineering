---
title: Structured output, retries and choosing a model
description: Schemas, validation, backoff, and a selection plan with the quality bar set first.
sidebar:
  order: 3
---

Code cannot reliably parse free prose. Ask for structure, then still check the result.

| Approach | What it guarantees |
| --- | --- |
| Free text | Nothing a parser can trust |
| JSON mode | Valid JSON. Field names and types can still drift |
| Enforced schema | Fields and types match the schema on a completed reply |

A schema does not check rules between fields, such as an end date after a start date, or business rules, such as a spending limit. Those checks belong in your code.

Make a field optional when the input may not contain it. Otherwise the model invents a value to satisfy the schema. Restrict closed sets with a fixed list of allowed values, and include an `unclear` option when guessing would be worse than asking.

## Repair, or send to a person

If a data rule fails, you can send the error back once or twice and ask for a corrected object. Give the model an honest way out, such as `unclear`.

Do not send a business-rule failure back to the model. Asked to fix "over the limit", it may rewrite the user's request so the check passes. Policy decisions go to a person or to ordinary code.

A refusal or a content-filter block returns no parsed object. Give that case its own path.

## Retries

| Error | Kind | Action |
| --- | --- | --- |
| 429, 5xx, timeout | Transient | Wait and retry |
| 400, 401, 403, 404 | Permanent | Fix the request. Retrying the same call fails the same way |

Exponential backoff doubles the wait. Jitter adds randomness so many clients do not retry in the same instant. Honour a `Retry-After` header, and cap the attempts.

Retries multiply when they are nested. If your code retries 4 times and the client library also retries twice, one user action can become 12 model requests. Set one layer to zero.

Retry only the model call. If a function calls the model and then sends an email, a timeout after the send can send the email twice. Make side effects safe to repeat, for example with a unique request id.

## Choosing a model

1. Write the quality bar before you look at results.
2. Prove the task on a strong model. If it fails there, fix the prompt or the task.
3. Step down to cheaper models while the bar still holds.
4. Judge finalists by their worst run.
5. Use public benchmarks only as a shortlist. Your labelled set decides.
6. Pin a dated version.

Other cost levers: ask for shorter answers, lower reasoning effort on easy tasks, and batch overnight work when the provider offers a cheaper batch path.

Where data may be stored, and for how long, is a decision for the person responsible for that data. Bring the facts: region, retention, and the model version that will actually run.

Next: [Self-check](/07-calling-llms/self-check/).
