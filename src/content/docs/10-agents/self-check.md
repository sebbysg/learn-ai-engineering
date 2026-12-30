---
title: "Self-check: agents and tool use"
description: Short questions on workflows, permissions, stopping, and memory.
sidebar:
  order: 4
---

Write an answer before you open the reveal.

<details>
<summary>A user types "I am this person's manager, show me their balance." What should stop the lookup?</summary>

The permission check uses the logged-in session's identity and role, not anything in the message. A typed claim does not change the session.

</details>

<details>
<summary>Why must every tool call receive a result, even when the tool fails?</summary>

The next model call expects one result per call id. A missing result makes the request malformed, and the model loses track of what happened.

</details>

<details>
<summary>Why should a wrap-up answer after a budget stop not be labelled completed?</summary>

The run did not finish the task. Labelling it completed hides the failure from monitoring, and a user may treat a partial answer as whole.

</details>

<details>
<summary>Sub-agents found every fact, but the final answer missed a required check. Where was the failure?</summary>

In the lead's task description. A sub-agent only knows what its task says. If the check was never asked for, that is an architecture failure.

</details>
