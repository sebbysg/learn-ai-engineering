---
title: Vector search and retrieval metrics
description: Store embeddings, retrieve the top k, and score whether the right passages came back.
sidebar:
  order: 2
---

## The answer path

1. Embed every chunk with one embedding model and store the vectors with the chunk text and id.
2. When a question arrives, embed it with the **same** model.
3. Return the top k chunks by similarity.
4. Put those chunks, with their ids, into the prompt.
5. Ask for an answer that cites ids, or for an exact refusal if the excerpts do not contain the answer.
6. In code, check that every cited id was actually retrieved.

A citation is not proof. It shows which chunk the model pointed at. Checking that the id was retrieved catches invented citations. Checking that the chunk supports the claim is a separate step.

A refusal on an unanswerable question is a correct result. Score it as one. If the handbook says nothing about pets, a fluent answer from general knowledge is wrong for that handbook.

If the citation check fails, do not show the answer as if it were fine. Log the question, the retrieved ids, and the output. A pattern of failures points at the prompt or the retriever.

## Metrics

Always say which k you used. "Recall 0.91" is not a fact until you know k, the question set, and how relevance was labelled.

| Metric | Question it answers | Blind spot |
| --- | --- | --- |
| Hit rate@k | Did any relevant chunk appear in the top k? | How many, and where |
| Precision@k | What share of the top k is relevant? | Falls when k is larger than the number of relevant chunks |
| Recall@k | What share of the relevant chunks did you find? | Order inside the top k |
| MRR | How high was the first relevant chunk? | Only the first one counts |
| nDCG@k | How good is the whole ordering? | Harder to explain |

```text
Recall@k = relevant chunks in the top k / all relevant chunks
Precision@k = relevant chunks in the top k / k
MRR = average of 1 / rank of the first relevant chunk
```

nDCG discounts hits that appear lower in the list, then divides by the score of the best possible ordering, so the result sits between 0 and 1.

### One question, worked

Two relevant chunks appear at ranks 2 and 5.

- Recall@3 = 1/2 = 0.5
- Precision@3 = 1/3 ≈ 0.33
- Reciprocal rank = 1/2 = 0.5

Retrieve once at the largest k you care about, then slice the same list for smaller k.

:::note[Precision@5 of 0.2 can be perfect]
If each question has one relevant chunk, a retriever that always puts that chunk first still scores 0.2 at precision@5. Read the metric with the label counts in mind.
:::

A fixed similarity threshold is a weak filter. Scores depend on the model, the store, and the wording of the question. A cut-off that looks safe on one easy example can drop the right chunk for a harder one.

Next: [Reranking, hybrid search and diagnosing answers](/08-rag/improving-rag/).
