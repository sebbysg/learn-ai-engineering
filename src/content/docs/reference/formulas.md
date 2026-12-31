---
title: Formulas
description: Core formulas for metrics, training, attention, cost, retrieval, and serving.
sidebar:
  order: 2
---

Each formula has a plain meaning and one worked number. The worked numbers use the same small examples as the lessons.

## Classification

Worked counts: 200 cases, 40 true positives, 10 false positives, 20 false negatives, 130 true negatives.

$$
\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}
$$

Share of all predictions that were right. $(40 + 130) / 200 = 0.85$. Misleading when one class is rare.

$$
\text{Precision} = \frac{TP}{TP + FP}
$$

Of the cases flagged positive, the share that really were. $40 / 50 = 0.80$.

$$
\text{Recall} = \frac{TP}{TP + FN}
$$

Of the cases that really were positive, the share that were found. $40 / 60 \approx 0.667$.

$$
F_1 = \frac{2 \times \text{precision} \times \text{recall}}{\text{precision} + \text{recall}}
$$

A balance of the two. About $0.727$ on the counts above.

## Regression and forecasting

$$
\text{MAE} = \frac{1}{n}\sum_i |y_i - \hat{y}_i|
$$

Average absolute miss. Errors $+10, -10, +30, -10$ give MAE $15$.

$$
\text{RMSE} = \sqrt{\frac{1}{n}\sum_i (y_i - \hat{y}_i)^2}
$$

The same errors give RMSE $\sqrt{300} \approx 17.3$. RMSE is at least MAE, and the gap shows how much of the error comes from a few large misses.

## Training

$$
w_{\text{new}} = w - \eta \frac{\partial L}{\partial w}
$$

Move a weight against its gradient. Learning rate $\eta$ sets the step size.

$$
\text{Gini} = 1 - \sum_k p_k^2
$$

A tree node's impurity. Shares $0.6$ and $0.4$ give $0.48$.

## Attention and cost

$$
\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^{\mathsf{T}}}{\sqrt{d_k}}\right)V
$$

Each token mixes values from other tokens. The square root keeps scores from saturating softmax.

$$
\text{cost} = \frac{(t_{\text{in}} - t_{\text{cached}})p_{\text{in}} + t_{\text{cached}}p_{\text{cached}} + t_{\text{out}}p_{\text{out}}}{1{,}000{,}000}
$$

Token counts times the price per million. Output tokens usually cost more than input tokens. This assumes the input count $t_{\text{in}}$ includes the cached tokens. Some providers report them separately, so check the usage fields first.

## Retrieval

$$
\text{Recall@}k = \frac{\text{relevant chunks in the top } k}{\text{all relevant chunks}}
$$

Two relevant chunks, one of them in the top 3: recall@3 $= 0.5$.

$$
\text{MRR} = \text{average of } \frac{1}{\text{rank of the first relevant chunk}}
$$

A first hit at rank 2 scores $0.5$ for that question.

## Serving memory

$$
\text{weights in GB} = \text{parameters in billions} \times \text{bytes per parameter}
$$

An 8 billion parameter model in bf16 is about $16$ GB of weights. GPU memory is counted in GiB ($1024^3$ bytes), so compare it as $16 \times 10^9 / 1024^3 \approx 14.9$ GiB.

$$
\text{cache bytes per token} = 2 \times L \times H_{\text{KV}} \times d_{\text{head}} \times b
$$

$L$ layers, $H_{\text{KV}}$ key-value heads, head size $d_{\text{head}}$, $b$ bytes per value.
