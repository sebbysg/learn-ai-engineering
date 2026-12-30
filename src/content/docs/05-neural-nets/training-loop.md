---
title: How a network learns
description: Loss, gradients, backpropagation, and the PyTorch training loop.
sidebar:
  order: 1
---

Training repeats four ideas:

1. Run the inputs through the current weights. That is the forward pass.
2. Turn the mistakes into one number. That is the loss.
3. Work out, for each weight, which way the loss would move if the weight moved a little. That slope is the gradient.
4. Nudge every weight a small step against its gradient.

The step size is the **learning rate**. Too small and the loss crawls. Too large and the steps overshoot, so the loss bounces or blows up. Judge a run by where the curve settles, not by one lucky low point.

**Backpropagation** is the efficient way to compute those gradients. It applies the chain rule from the loss backwards through each operation, reusing intermediate results. It does not itself change the weights. The optimiser step does that.

## One step by hand

A single weight predicts `ŷ = w × x`, with squared error `L = (ŷ - y)²`. Let `x = 2`, `y = 10`, `w = 3`, learning rate `0.05`.

- Forward: `ŷ = 6`, loss `16`.
- Backward: the slope of the loss with respect to `w` is `-16`.
- Step: `w = 3 - 0.05 × (-16) = 3.8`. The new prediction is `7.6`, and the loss falls to `5.76`.

With a learning rate of `0.5`, the same gradient would jump `w` to `11`, the prediction to `22`, and the loss to `144`. That one calculation is why the learning rate matters.

## The PyTorch loop

| Line | Job | What breaks if you skip it |
| --- | --- | --- |
| `pred = model(x)` | Forward pass | Nothing to score |
| `loss = loss_fn(pred, y)` | One number for how wrong | No direction to move |
| `optimizer.zero_grad()` | Clear stored gradients | PyTorch adds gradients, so they pile up |
| `loss.backward()` | Compute every gradient | `step` uses missing or stale values |
| `optimizer.step()` | Move the weights | The model never learns |

PyTorch adds new gradients to old ones on purpose. That lets you accumulate several small batches before one update. The cost is that you must clear them when you do not want that.

## Learning rate, batch size, optimiser

- **Batch size.** Small batches give many noisy updates. Large batches give fewer, smoother updates and use the hardware in parallel. Mini-batches of 32 to 512 are a common compromise. A batch of 1 can take longer per epoch than a batch of 256, because each update has overhead and the machine cannot work in parallel.
- **SGD** steps in proportion to the slope. It often uses a larger learning rate, around 0.1.
- **Adam** keeps running averages of recent slopes and scales each weight's step to about the learning rate. Typical rates are 0.001 to 0.01. A rate copied from SGD to Adam usually diverges.

## Reading a curve

| What you see | Likely cause | What to change |
| --- | --- | --- |
| Training loss falls smoothly but very slowly | Learning rate too low | Raise it stepwise |
| Training loss jumps and ends worse than it started | Learning rate too high | Lower it by a factor of 3 to 10 |
| Training loss keeps falling while validation loss rises | Overfitting | Early stopping, more data, regularisation, or a smaller model |

Keep three splits: training to fit weights, validation to choose settings, test for one final estimate. If you pick the best of 40 settings by looking at the test score, that score is no longer a fair estimate.

## Activations

A stack of linear layers with nothing between them collapses into one linear function. It can only draw straight boundaries. A non-linear activation adds the bend that lets depth model curves.

- **ReLU** keeps positive values and zeros the rest. It is the usual hidden-layer choice.
- **Sigmoid** squashes one number into a probability between 0 and 1.
- **Softmax** turns a vector of scores into probabilities that sum to 1.

PyTorch's `CrossEntropyLoss` applies softmax internally. The model should output raw scores, called logits. Applying softmax twice squashes the gradients.

Next: [Images and convolutional networks](/05-neural-nets/vision/).
