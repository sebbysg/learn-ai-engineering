---
title: "Self-check: NLP and transformers"
description: Short questions on tokens, similarity, attention and adaptation.
sidebar:
  order: 4
---

Write an answer before you open the reveal.

<details>
<summary>Why can the same support message cost more in one language than in English?</summary>

The tokeniser was learned mostly from the text it saw in training, often English-heavy. Another script can split into more tokens for the same meaning. Cost and context limits count tokens, not characters.

</details>

<details>
<summary>Two documents point in the same direction, but one vector is twice as long. Which measure ranks them equal, cosine or dot product?</summary>

Cosine. It looks only at the angle. The dot product grows with length, so the longer vector wins even when the direction is the same.

</details>

<details>
<summary>Why does a decoder need a causal mask during training?</summary>

Without the mask, a position can see the token it is meant to predict. The loss falls by copying. At generation time there is no future token to copy, so the model fails at the real task.

</details>

<details>
<summary>You need vectors for 10,000 articles so you can search them later. Encoder or decoder?</summary>

An encoder-only embedding model. It produces one vector per text, which you can store and compare. A decoder is the tool for writing a new answer after search has found the articles.

</details>

<details>
<summary>A policy changes every month and answers must cite the current document. Fine-tune or retrieve?</summary>

Retrieve. The current text can be swapped without retraining, and a citation can point at the passage. Fine-tuning would bake last month's policy into the weights.

</details>
