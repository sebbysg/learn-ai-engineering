---
title: "Calling LLMs: prompting and reliable output"
description: Treat a model call as a metered, forgetful, sometimes failing function.
sidebar:
  order: 0
---

A model call is an unreliable, metered function. It forgets everything between calls, charges by the token, returns probabilities rather than guaranteed facts, and sometimes fails. Useful code designs for those four properties.

## Pages

1. [Calls, tokens, cost and API keys](/07-calling-llms/calls-cost-and-keys/)
2. [Prompting and choosing the next token](/07-calling-llms/prompting/)
3. [Structured output, retries and choosing a model](/07-calling-llms/reliable-output/)
4. [Self-check](/07-calling-llms/self-check/)
5. [Topic map](/07-calling-llms/topic-map/)

Tokens and context limits come from [module 6](/06-nlp-transformers/). Retrieval, in [module 8](/08-rag/), is what you add when the model must answer from your documents.
