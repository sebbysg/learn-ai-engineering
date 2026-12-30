---
title: Traces, denials and private data
description: What to record, why denials vanish from error rates, and how to keep personal data out of logs.
sidebar:
  order: 2
---

Observability means understanding what an application did from the records it produces. It lets you investigate. It does not prevent anything, and it never replaces permission checks.

| Record | What it is |
| --- | --- |
| Span | One operation, such as a model call or a tool call, with timing and attributes |
| Trace | All spans for one request, linked by a trace id |
| Session | Related traces, such as a failed attempt and its retry. A session id grants no permission |
| Metrics | Totals across requests: error rate, denial rate, latency percentiles |

P99 latency is the time below which 99% of requests finish. It shows the slow tail that the average hides.

Record the permission decision and the execution outcome as separate fields. A denied action can return normally, so error counts never show it. A missing outcome means unknown, not blocked.

A dashboard can show a 0.2% error rate while 9% of proposed actions are denied. Only a decision field on the span reveals that. Rising denials can mean an attack, a confused prompt, or a policy that blocks legitimate work.

Sampling and retention remove traces. A missing trace does not mean nothing went wrong.

## What a tool-call span can hold

Trace and parent ids, tool name, argument shape rather than values, permission decision and reason, execution outcome, result size, latency, model name and version, prompt version, token counts, and cost.

Do not capture record contents, message bodies, or personal identifiers in clear.

## Privacy in telemetry

Traces are stored, searched, and shared, so anything personal in them spreads. In order of safety:

1. Do not capture the field.
2. Redact it.
3. Partially mask it.
4. Pseudonymise it with a token that cannot be reversed without a separately held key.
5. Generalise it, such as an age band instead of a birth date.

A detector that scores well on an English benchmark can still miss local identifiers, mixed-language text, and local name patterns. Test it on your own data. Set retention deliberately: raw content for a short period, metadata for longer.

During an incident, investigate with ids and permission logs. Do not paste private data into a shared channel.

Next: [Cost per success and governance](/11-safety-observability/cost-and-governance/).
