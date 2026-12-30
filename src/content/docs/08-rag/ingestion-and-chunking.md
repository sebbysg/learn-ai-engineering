---
title: Ingestion and chunking
description: Clean documents, choose chunk size by measurement, and keep labels as text.
sidebar:
  order: 1
---

Whatever you put in the index can come back as an answer, with a citation that makes it look authoritative. Clean before you embed.

## Prepare the text

- Parse the source, whether PDF, HTML, or Markdown.
- Drop front matter, repeated headers, and page numbers that add noise.
- Remove near-duplicates. Two copies of the same policy will crowd the top results.
- Keep a stable id and the source location with every chunk, so a citation can point somewhere real.

A simple near-duplicate check slides a window of a few words across each text. Each window is a shingle. Jaccard similarity is the share of shingles the two texts have in common:

```text
Jaccard(A, B) = shared shingles / shingles in either text
```

A score near 1 means the texts are almost the same.

## Chunk size is a trade

| Choice | Gets better | Gets worse |
| --- | --- | --- |
| Larger chunks | A rule and its condition stay together | The embedding blurs several topics, and each answer costs more tokens |
| Smaller chunks | Each embedding is sharper | A rule can be split from its exception |
| Overlap | Boundary text appears in both chunks | The same evidence exists twice, which skews labels and metrics |

Split on headings first when the document has sections. Then split long sections by size. A fixed character cut across the whole file often separates "Staff on probation may not claim dental benefits" from the next sentence that creates an exception.

Choose the size by measuring retrieval on labelled questions, not by guessing. Label the evidence as **text**, not as chunk ids. "This sentence must be retrieved" stays valid after you re-chunk. A chunk id does not.

Overlap makes Recall@1 harder to read. If the evidence sits in two overlapping chunks, a question can never score above 0.5 at k = 1, however good the ranking.

If a rule still splits after careful chunking, retrieve a small child chunk for search and pass its larger parent section to the model.

Next: [Vector search and retrieval metrics](/08-rag/retrieval-and-metrics/).
