---
title: "Self-check: safety, observability and cost"
description: Short questions on injection, traces, cost, and ownership.
sidebar:
  order: 4
---

Write an answer before you open the reveal.

<details>
<summary>An assistant reads customer chat, looks up order history, and can issue refunds. Name the three risky ingredients.</summary>

Untrusted input is the chat text. Private data is the order history. The external action is the refund. Break the combination by requiring a person to approve refunds, or by scoping retrieval to the signed-in customer's own orders.

</details>

<details>
<summary>Why must the allowed recipient list come from application state rather than from the model's arguments?</summary>

Model arguments can be steered by injected text. Application state comes from the authenticated session and the task definition, which the content the model reads cannot change.

</details>

<details>
<summary>A session id groups a failed attempt and its retry. Why does it grant no permission?</summary>

It is a label for investigation. Permission comes from authentication and authorisation checks at the point of action.

</details>

<details>
<summary>Why can a cheaper model raise cost per successful task?</summary>

If it fails more often, the retries and fallbacks are part of the cost. Divide total cost by successful tasks, not by calls.

</details>
