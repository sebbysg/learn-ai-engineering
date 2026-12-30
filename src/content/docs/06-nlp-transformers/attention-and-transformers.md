---
title: Attention and transformer blocks
description: Queries, keys, values, masks, position, and the three model families.
sidebar:
  order: 2
---

Attention lets each token's vector move towards the neighbours that matter for it.

Each token produces three vectors:

- a **query**: what it is looking for
- a **key**: what it offers
- a **value**: what it passes on if matched

Scores are query-key dot products, scaled, and turned into weights by softmax. The output is the weighted sum of values.

```text
Attention(Q, K, V) = softmax(Q Kᵀ / sqrt(d_k)) V
```

Dividing by the square root of the key dimension keeps scores from growing so large that softmax saturates.

In "I sat on the river bank", the query from `bank` matches the key from `river`, so `bank`'s output moves towards the river sense. In "The bank raised its rates", it matches `rates`. Same starting vector, two outputs. That is contextual meaning.

## Masks

An encoder lets every token look at every other token. A decoder blocks later tokens, so a position cannot see the token it is supposed to predict. Without that triangular mask, training can succeed by copying, and the model learns little about predicting the future.

```mermaid
flowchart TD
  tokens[Token vectors] --> qkv[Queries, keys, values]
  qkv --> scores[Scaled scores]
  scores --> mask[Optional causal mask]
  mask --> weights[Softmax weights]
  weights --> mix[Weighted sum of values]
```

**Multi-head attention** runs several smaller attentions in parallel, then joins the results. One head can track syntax while another tracks topic.

Attention alone ignores order. Shuffle the tokens and the outputs are the same vectors in a new order. Position has to be added separately: sine and cosine patterns in the original Transformer, or rotary position embeddings in many current models, which rotate queries and keys by an angle that depends on position.

## The rest of the block

Each block is attention, then a feed-forward network. Both are wrapped in a residual connection, which adds the input back, and layer normalisation, which keeps the scale of each vector stable. The feed-forward network holds a large share of the parameters. Attention moves information between positions. The feed-forward network transforms it at each position.

Attention compares every token with every other, so the work grows with the square of the length. Doubling the context roughly quadruples that part of the cost. A **KV cache** stores past keys and values so generation does not recompute them. Each new step becomes cheaper, and the cache costs memory for every token, in every layer and head.

## Model families

| Family | What it sees | Typical use |
| --- | --- | --- |
| Encoder-only | Every token sees every other | Embeddings, classification, reranking |
| Decoder-only | Each token sees only the past | Chat and generation |
| Encoder-decoder | An encoder reads the input; a decoder writes the output | Translation, summarisation |

If you need a vector, you probably want an encoder. If you need new text, you want a decoder. A retrieval system often uses both: an encoder to search, a decoder to write the answer.

Some models share key and value heads across several query heads, which shrinks the KV cache. Mixture-of-experts models route each token to a few expert feed-forward networks, so compute per token stays smaller than the total parameter count. Memory still has to hold every expert.

Next: [Training, fine-tuning and alignment](/06-nlp-transformers/training-and-adaptation/).
