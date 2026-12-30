---
title: Training, fine-tuning and alignment
description: Pretraining, instruction tuning, preference tuning, and when to use LoRA or retrieval.
sidebar:
  order: 3
---

Modern language models are usually built in stages.

1. **Pretraining** predicts the next token over a huge mixed corpus. This gives knowledge and fluency. It does not, by itself, make a helpful assistant.
2. **Supervised fine-tuning** trains on instruction and answer pairs, so the model follows requests.
3. **Preference tuning** pushes the model towards answers people prefer.

RLHF trains a reward model on ranked pairs, then optimises the language model against that reward, with a penalty for drifting too far from the starting model. The penalty matters because the reward model is only an approximation. Optimised hard, the language model can find outputs the reward model likes and people do not. DPO skips the separate reward model and trains directly on preferred and rejected pairs.

## Full fine-tuning and LoRA

Full fine-tuning updates every weight. It needs memory for the whole model, and a full copy for each task.

LoRA freezes the original matrix and learns a small low-rank change beside it:

```text
W = W_0 + B × A
trainable parameters = r × (d + k)
```

`r` is the rank, often a small number such as 8. A 4,096 × 4,096 matrix has about 16.8 million weights. LoRA with rank 8 trains `8 × (4096 + 4096) = 65,536` of them, under half a percent. The adapter file is small, the base model can be shared, and swapping tasks means swapping adapters.

QLoRA does the same on a frozen model stored at lower precision, which cuts memory further.

## Prompt, retrieve, or fine-tune

| Need | First choice | Why |
| --- | --- | --- |
| Answers must follow documents that change | Retrieval | Facts belong in the context, where they can be updated and cited |
| Facts change every week | Retrieval | Weights trained last week are already stale |
| A stable house style or report shape, after prompting is unreliable | LoRA on good examples | Fine-tuning teaches form and behaviour more cheaply than a huge repeated prompt |
| A one-off task with a clear instruction | Prompting | No training run is needed |

Fine-tuning is a poor way to add a private handbook. Retrieval is a poor way to force a rigid output format if the model keeps ignoring the instruction. Try the cheaper option first, and measure.

Next: [Self-check](/06-nlp-transformers/self-check/).
