---
title: "Practice: language models and retrieval"
description: Fresh practice questions on tokens, cost, prompts, and retrieval.
sidebar:
  order: 6
---

These questions were written for this site. Write an answer before you open the reveal.

<details>
<summary>Why can two neighbouring token ids belong to unrelated pieces of text?</summary>

An id is only an index in the vocabulary. Meaning comes from the embedding, not from the number being close to another number.

</details>

<details>
<summary>A ten-turn chat resends the history every turn. Why does cost grow faster than the number of turns?</summary>

Each turn includes the earlier turns. The extra input from history grows with the square of the number of turns.

</details>

<details>
<summary>A schema requires an end date, and the user never gave one. What should the schema allow?</summary>

An optional end date, with a description that empty means "not stated". Otherwise the model invents a date to satisfy the schema.

</details>

<details>
<summary>The right passage is usually in the top 10 but at rank 7. Which fix matches that symptom?</summary>

Rerank the short list. Coverage is already there. The order is the problem.

</details>

<details>
<summary>The retrieved passage says the limit is 3 days. The answer says 5 days. Which half of a RAG system failed?</summary>

Generation. Retrieval found the evidence, and the answer changed the fact. Check the answer against the cited passage.

</details>
