---
title: Retrieval-augmented generation
description: Find evidence in your documents, then write an answer only from that evidence.
sidebar:
  order: 0
---

RAG is two systems joined together. Retrieval finds passages. Generation writes from those passages. If retrieval misses the evidence, a better prompt cannot invent it. If generation ignores the evidence, perfect retrieval does not save the answer. Measure and debug the two halves separately.

A model remembers what training put in its weights. That memory stops at a date, and it never saw your private documents. When it does not know, it still produces something plausible. RAG adds text at question time. Change the documents and the answers can change, with no retraining.

## Pages

1. [Ingestion and chunking](/08-rag/ingestion-and-chunking/)
2. [Vector search and retrieval metrics](/08-rag/retrieval-and-metrics/)
3. [Reranking, hybrid search and diagnosing answers](/08-rag/improving-rag/)
4. [Self-check](/08-rag/self-check/)

```mermaid
flowchart TD
  docs[Documents] --> clean[Clean and chunk]
  clean --> embed[Embed each chunk]
  embed --> store[Vector store]
  question[Question] --> qembed[Embed the question]
  qembed --> store
  store --> topk[Top k chunks]
  topk --> prompt[Prompt with chunk ids]
  prompt --> answer[Cited answer or refusal]
  answer --> check[Code checks the cited ids]
```

Embeddings and similarity come from [module 6](/06-nlp-transformers/tokens-and-embeddings/). Cited, structured answers come from [module 7](/07-calling-llms/reliable-output/).
