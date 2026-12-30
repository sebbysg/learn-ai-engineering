---
title: "Self-check: retrieval-augmented generation"
description: Short questions on chunking, retrieval metrics and diagnosing a wrong answer.
sidebar:
  order: 4
---

Write an answer before you open the reveal.

<details>
<summary>Why store labelled evidence as sentences rather than chunk ids?</summary>

Chunk ids change when you change the chunking. A sentence label still says what must be retrieved after the split changes.

</details>

<details>
<summary>The right passage is in the top 10 but usually at rank 8. Which fix matches that symptom?</summary>

Rerank the short list with a cross-encoder. The coverage is already there. The order is the problem.

</details>

<details>
<summary>A question about form code `AB-19` retrieves chunks about other forms. What should you add?</summary>

Hybrid search. A keyword index can match the exact code that an embedding search blurs.

</details>

<details>
<summary>The retrieved chunk says compassionate leave is 3 days. The answer says 5 days. Which half failed?</summary>

Generation. Retrieval found the evidence, and the answer changed the fact. Tighten the instruction to answer only from the excerpts, and check numbers against the cited chunk.

</details>

<details>
<summary>Why is a citation check not the same as a faithfulness check?</summary>

The citation check only asks whether the cited id was retrieved. Faithfulness asks whether that chunk actually supports the claim. A model can cite a real chunk and still misstate it.

</details>
