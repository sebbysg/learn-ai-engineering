---
title: Reranking, hybrid search and diagnosing answers
description: Match each retrieval fix to a failure, then separate retrieval errors from grounding errors.
sidebar:
  order: 3
---

Every extra technique fixes one failure and costs something. Diagnose first, apply the matching fix, then measure again.

| Technique | Fixes | Cost |
| --- | --- | --- |
| Cross-encoder reranking | The right chunk is retrieved but ranked low | A second model scores each question-chunk pair |
| Parent-child retrieval | A rule was split across chunks | Parent sections can overlap |
| Query rewriting | The question's words differ from the document's words | An extra model call |
| Multi-query | One phrasing misses the chunk | Several searches and a merge |
| Hybrid search | Exact codes, names, and numbers that embeddings blur | A keyword index plus a vector index, then a merge |

A **bi-encoder** embeds the question and the chunks separately, so chunk vectors are computed once and search is fast. A **cross-encoder** reads the question and one chunk together. It is slower and more accurate, so it reranks a short list rather than the whole collection.

A wider shortlist can score worse. More candidates give the reranker more chances to promote a chunk that only shares a few words.

If the evidence never appears at any k, no reranker can repair that. Check that the passage was ingested, not dropped in cleaning, and not split away from its meaning. Then revisit chunking or the embedding model.

## Match the symptom

- Evidence is always in the top 10 but often at rank 6 to 9: rerank the top 10.
- "Can I claim for spectacles?" misses a section titled "Optical benefits": rewrite the query or search several phrasings.
- Questions about form `HR-27B` retrieve other forms: add keyword search. Embeddings blur exact codes.
- Evidence never appears even at k = 20: a coverage problem, not a ranking problem.

## The three questions for a wrong answer

| Check | Asks | If it fails |
| --- | --- | --- |
| Context relevance | Did retrieval bring the right material? | Fix retrieval |
| Faithfulness | Is every claim supported by that material? | Fix the prompt, the citation check, or the refusal rule |
| Answer relevance | Does the answer address the question that was asked? | Fix the prompt and how the question is handled |

A practical order: was the evidence retrieved? If not, it is a retrieval miss. If yes, did the answer change a fact? Then it is a grounding failure. If the answer is grounded but answers a different question, it is an answer-relevance failure.

## Where the numbers lie

- Overlap duplicates change recall for reasons unrelated to quality.
- Tuning chunk size or k on the same questions you later report makes the score optimistic.
- A model used as a judge is noisy. Run the evaluation twice to see the noise floor.
- A refusal counter that matches one exact string misses honest refusals worded differently.

Hold the knowledge base to a high standard. Stale, duplicated, or personal text goes straight into answers.

Next: [Self-check](/08-rag/self-check/).
