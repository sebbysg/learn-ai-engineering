---
title: Calls, tokens, cost and API keys
description: Stateless requests, token prices, prompt caching, and keeping keys out of Git.
sidebar:
  order: 1
---

## The model does not remember

Each call is independent. A conversation exists because your code sends the history again on the next turn. Input tokens therefore grow every turn.

If a provider offers server-side history, the conversation is stored on their side for some retention period. That is a data-handling decision for a person responsible for the data, not a default a script should switch on.

## What a call costs

Input and output tokens are priced separately. Output usually costs more. Reasoning models also produce hidden reasoning tokens, billed as output, which delay the first visible token.

```text
cost = (
  (input_tokens - cached_tokens) × input_price
  + cached_tokens × cached_price
  + output_tokens × output_price
) / 1_000_000
```

Prices are usually quoted per million tokens.

Over a conversation, if `b` tokens are resent every turn and each turn adds about `c` tokens:

```text
total input ≈ n × b + c × n × (n - 1) / 2
```

The second term grows with the square of the number of turns. Long chats need trimming or summarising.

**Prompt caching** reuses an identical prefix, starting at the first token. Put stable text first, such as instructions and a handbook, and the changing question last. A timestamp at the top of the system prompt makes every prefix different, so nothing after it is cached.

## A first call

Provider field names differ. The ideas do not: send messages, read the text, read why generation stopped, and read the token usage.

```python
import os
from dotenv import load_dotenv

load_dotenv()
api_key = os.environ["MODEL_API_KEY"]
print(len(api_key))  # never print the key itself
```

Keep the key in an environment variable or a `.env` file. Add `.env` to `.gitignore`. If a key is committed, revoke it and make a new one. Removing the line from the latest commit does not remove it from history.

Pin a dated model version when results must stay comparable. A short deployment name can be pointed at a newer model without your code changing.

## Check the status, not only the text

A low output limit combined with high reasoning effort can return an empty string and no exception. Read the status or stop reason. If generation hit the length limit, do not parse the partial JSON.

Next: [Prompting and choosing the next token](/07-calling-llms/prompting/).
