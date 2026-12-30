---
title: Tokens and embeddings
description: Subword tokens, token IDs, vectors, and the similarity measures used later in search.
sidebar:
  order: 1
---

## Why subword tokens

A word-level vocabulary explodes and cannot handle unseen words. A character-level sequence is very long. Subword tokens sit between the two.

Byte pair encoding starts from small pieces and repeatedly merges the most frequent adjacent pair into a new token. The merge list is learned once from a corpus, then applied to every later input.

Consequences you can derive from that rule:

- A token ID is only an index. Neighbouring IDs are not related words. Meaning arrives with the embedding.
- Text unlike the training corpus splits into more pieces. Other scripts, numbers, and emoji often cost more tokens for the same meaning. Billing, context limits, and rate limits all count tokens.
- Numbers split by spelling, not by place value. `1234567` might become `123`, `456`, `7`. That is one reason arithmetic is unreliable.
- Whitespace is data. `hello` and ` hello` can be different tokens.
- Do not casually lower-case or strip accents in front of a generator that must reproduce the text.

A rough English rule of thumb is about 4 characters, or about three quarters of a word, per token. Use it for a first estimate, then measure with the model's own tokeniser.

## Embeddings

An embedding places each token, or a whole text, as a vector so that nearby means similar in the way the model learned.

Early methods built that space from counts. word2vec and GloVe learned it directly. Those vectors are **static**: one vector per word, so `bank` is a blend of river and money. More data cannot give a static embedding two senses.

Three ways to compare vectors:

| Measure | Looks at | Watch out for |
| --- | --- | --- |
| Cosine | Angle only | Ignores length |
| Dot product | Angle and length | Longer vectors score higher |
| L2 distance | Gap between the tips | Smaller means more similar |

```text
cosine(a, b) = (a · b) / (length(a) × length(b))
```

If every vector is scaled to length 1, the three measures give the same ranking.

**Pooling** turns several word vectors into one text vector, often by averaging. Averaging ignores order. A sentence and the same words swapped can score as identical. A single "not" barely moves a long vector. A decisive word in a long chunk is drowned. That is one reason retrieval systems chunk documents instead of embedding a whole book as one vector.

:::caution[Do not mix embedding spaces]
Vectors from two models cannot be compared just because they have the same length. Each model builds its own space. A cosine across spaces is a meaningless number that raises no error.
:::

A fixed similarity cut-off such as 0.8 does not transfer between models. Rank by score, or calibrate a threshold on labelled pairs for that model.

Next: [Attention and transformer blocks](/06-nlp-transformers/attention-and-transformers/).
