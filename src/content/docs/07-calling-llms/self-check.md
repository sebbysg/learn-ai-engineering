---
title: "Self-check: calling LLMs"
description: Short questions on cost, prompts, schemas and retries.
sidebar:
  order: 4
---

Write an answer before you open the reveal.

<details>
<summary>Why does a ten-turn chat cost more than ten separate one-turn calls with the same questions?</summary>

Each turn resends the earlier turns. Input tokens grow through the conversation, so the total input is larger than the sum of the questions alone.

</details>

<details>
<summary>You put today's date as the first line of the system prompt. What happens to prompt caching?</summary>

Caching needs an identical prefix from the first token. A date that changes makes the prefix different every day, so the long stable text after it is not served from cache.

</details>

<details>
<summary>A leave request says "from 3 March" and the schema requires an end date. What goes wrong?</summary>

The model has to invent an end date to satisfy the schema. Make the field optional, with a description that null means "not stated", and let your code ask the person.

</details>

<details>
<summary>HTTP 429 and HTTP 400: which one do you retry?</summary>

Retry 429 after waiting. It means you are sending too fast. Do not retry 400 unchanged. The request itself is malformed and will fail again.

</details>

<details>
<summary>Why prove a task on a strong model before shopping for a cheaper one?</summary>

If the strong model cannot do the task, the prompt or the task is the problem. A failure on a small model alone sends you tuning the wrong thing.

</details>
