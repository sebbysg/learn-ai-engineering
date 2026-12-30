---
title: Prompting and choosing the next token
description: Temperature, top-p, prompt structure, and measuring a prompt over more than one run.
sidebar:
  order: 2
---

At each step the model scores every token in its vocabulary. Softmax turns those scores into probabilities. A decoding rule then picks one token.

**Temperature** rescales the scores before softmax. Below 1, the top choice dominates. Above 1, less likely tokens get more chance. Near 0, the model almost always picks the top token. Use a low temperature for extraction, classification, and code. Use a higher one when you want variety.

**Top-k** keeps a fixed number of likely tokens. **Top-p** keeps the smallest set whose probabilities add up to p, so the set shrinks when the model is confident. Adjust temperature or top-p, not both at once, or the effects become hard to reason about.

Reasoning models often reject temperature and offer a reasoning-effort setting instead.

Temperature 0 and a fixed seed make output more repeatable. They do not guarantee identical text. A close choice can still flip. If a test needs stability, check the label over several runs, not one exact string. A seed proves little unless you also run without it: if both agree, the model simply had a favourite.

## What belongs in a prompt

A prompt is a specification for one call:

- context the model needs
- the instruction
- the input
- examples, if the format is easier to show than to describe
- constraints, including what to do when the answer is not in the input

| Strategy | What it does | Cost |
| --- | --- | --- |
| Zero-shot | Instruction only | One call |
| Few-shot | A few worked pairs before the real input | A longer prompt |
| Chain of thought | Examples show intermediate steps | Longer output |
| Decomposition | Several smaller prompts, each easier to check | Several calls |

Few-shot means a few examples, not fewer instructions. Chain of thought does not always help a reasoning model, which may already reason internally and only spend more tokens.

Treat prompts as code. Keep them in version control. Measure each version on a fixed labelled set, over several runs. Users see individual runs, including the bad ones, so the worst run matters as much as the average.

Text that looks like filler can change the result. Removing it is an experiment.

Delimiters around untrusted input, plus a warning to treat that input as data, can help. They are not a security control. Stronger defences live outside the model: least privilege, and a person approving actions with side effects.

Next: [Structured output, retries and choosing a model](/07-calling-llms/reliable-output/).
