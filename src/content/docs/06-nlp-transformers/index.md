---
title: NLP and how transformers work
description: "From a string to the next token: tokens, embeddings, attention, and how models are adapted."
sidebar:
  order: 0
---

A language model never sees text. It sees integers. Those integers become vectors. Attention reshapes each vector using its neighbours. The last vector is used to predict the next integer.

Most surprising behaviour follows from one of those steps: a conversation that costs more in one language, weak arithmetic, search that misses a negation, or a long context that fills GPU memory.

## Pages

1. [Tokens and embeddings](/06-nlp-transformers/tokens-and-embeddings/)
2. [Attention and transformer blocks](/06-nlp-transformers/attention-and-transformers/)
3. [Training, fine-tuning and alignment](/06-nlp-transformers/training-and-adaptation/)
4. [Self-check](/06-nlp-transformers/self-check/)
5. [Topic map](/06-nlp-transformers/topic-map/)

The training loop from [module 5](/05-neural-nets/training-loop/) is the same loop. Here the target is the next token.
