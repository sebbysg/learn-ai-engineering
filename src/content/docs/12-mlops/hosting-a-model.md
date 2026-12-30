---
title: Hosting a model
description: Fit, engine support, licence, memory budget, and the difference between prefill and decode.
sidebar:
  order: 3
---

Serving a model is a memory problem first and a compute problem second. GPU memory must hold the weights once, and a key-value cache for every token of every user.

## Three checks before quality

1. Does it fit? Weights, cache, and overhead must fit in GPU memory with headroom.
2. Can the serving engine run it? Architecture, weight format, and GPU generation all matter.
3. Does the licence allow the use? Commercial use, redistribution, and attribution.

Only then do task quality and benchmark scores matter. A fine-tune keeps its base model's licence. A research-only licence can be fine for a prototype and block production.

Each model family expects its own chat template. A hosted API applies it. A self-hosted engine applies it only if the model ships one. A wrong template gives plausible but degraded output.

## The memory budget

$$
\text{weights in GB} = \text{parameters in billions} \times \text{bytes per parameter}
$$

Bytes per parameter are about 4 for fp32, 2 for bf16 or fp16, 1 for fp8 or int8, and about 0.5 for int4.

$$
\text{cache bytes per token} = 2 \times \text{layers} \times \text{KV heads} \times \text{head size} \times \text{bytes per value}
$$

The 2 is one key and one value. Grouped-query attention uses fewer key-value heads than query heads, which shrinks the cache.

$$
\text{users} = \left\lfloor \frac{\text{memory} \times \text{utilisation} - \text{weights} - \text{overhead}}{\text{context cap} \times \text{cache bytes per token}} \right\rfloor
$$

The model card's maximum context is rarely the right cap. It reserves room for requests far longer than you need. Set the cap from your longest realistic prompt plus reply, plus a margin.

Memory that looks full in `nvidia-smi` does not mean the server is overloaded. Some engines reserve the cache pool at start-up. Use the server's own running, waiting, and cache-usage figures.

## Prefill and decode

| Phase | What happens | Bottleneck | Shows up in |
| --- | --- | --- | --- |
| Prefill | The whole prompt is read and the cache is filled | Compute | Time to first token |
| Decode | One token per step, reading the weights | Memory bandwidth | Time between tokens |

A rough floor for time between tokens is weight bytes divided by memory bandwidth. Batching helps decode, because one read of the weights produces a token for every request in the batch.

A long wait followed by a normal stream is usually queueing or prefill. A stuttering stream is usually decode. Both at once, with flat throughput, means the server is at capacity.

GPU utilisation of 100% does not prove saturation. Raise concurrency and see whether tokens per second still rise.

## Levers

| Lever | Gives | Costs |
| --- | --- | --- |
| Weight quantisation | Smaller weights and more room | A small quality loss at 4-bit, larger on small models |
| Cache in fp8 | About half the cache per token | A small quality risk to measure |
| Context cap | Sets how many users fit | Too low truncates |
| Prefix caching | A shared prefix computed once | Helps only when prefixes are shared |
| Continuous batching | Requests join and leave each step | Built into engines such as vLLM |

One large weight can set the scale for a whole quantisation block and squash nearby values. Blockwise scales limit that damage.

A generic serving start looks like this. Pin the image and model versions you actually tested.

```bash
docker run --gpus all -p 8000:8000 \
  vllm/vllm-openai:latest \
  --model your-org/your-model \
  --max-model-len 4096 \
  --gpu-memory-utilization 0.90
```

Check the GPU with `nvidia-smi` before you start, and check the server's health endpoint after. Put nothing sensitive on a public port without authentication and a network control in front.

Next: [Self-check](/12-mlops/self-check/).
