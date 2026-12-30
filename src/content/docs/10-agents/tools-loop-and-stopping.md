---
title: Tools, the loop and stopping rules
description: What the harness checks, why cost grows with steps, and how to stop a run honestly.
sidebar:
  order: 2
---

The model never runs anything. It requests a tool call. The harness decides whether that call runs.

| Part of a tool | Sent to the model? | Purpose |
| --- | --- | --- |
| Name | Yes | The first thing the model matches |
| Description: what, when, when not, what comes back | Yes | The model's only manual |
| Parameter schema | Yes | A first check on arguments |
| The function | No | What actually runs |
| Permission level | No | Who may run it, and whether a person approves |

For each call the harness keeps the model's reply, looks up the tool, validates the arguments, checks permission in code using the logged-in session, runs the tool, turns exceptions into error messages, caps the result size, and returns one result per call.

Rules belong in code. "Staff may only see their own record" in a system prompt is a request the model can be talked out of. The check compares the requested id with the session's user id, which a typed claim cannot change.

Never pass model-written text to `eval()`. A calculator parses expressions against an allow-list of operations.

## The loop

1. Call the model with the history and the tool definitions.
2. Keep its reply.
3. If there are no tool calls, that reply is the answer. Stop.
4. Otherwise run every requested tool through the harness.
5. Append each result, tied to its call, and repeat.

A reply cut off at the output limit is an error, not an answer. Every tool call must get a result, even an error, or the next request is malformed.

Cost grows with the square of the steps, because each call resends a history that keeps growing. Cap tool-result size, cap steps and spend, cache the repeated prefix, and use a workflow when the steps are known. Log each model call and tool result as it happens, so a crash loses at most one step.

An agent that averages 4 steps can still produce a surprising bill. A few runs that go to 15 or 20 steps cost many times the average. Watch the distribution.

## Stopping rules

A cap of 20 steps is a safety net, not a stopping rule. A real rule checks, before each call, the step cap, a time cap, a cost cap, and a cap per tool. After each step, a progress monitor looks for new information.

Progress means a successful result not seen before, or new evidence. Errors, denials, and exact repeats do not count. Strip request ids and timestamps before comparing, or a stuck run looks novel.

On the first stall, nudge. If it stalls again, stop. A stopped run can get one wrap-up call with tools switched off, but its status stays `budget_exhausted` or `stalled`, never `completed`.

Choose caps from saved runs. Take the smallest cap that lets the correct runs finish, plus a small margin.

Next: [Context, memory and architectures](/10-agents/context-memory-architectures/).
