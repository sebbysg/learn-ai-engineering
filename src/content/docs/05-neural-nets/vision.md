---
title: Images and convolutional networks
description: Image tensors, convolution, pooling, and counting parameters.
sidebar:
  order: 2
---

Frame the problem first: one image in, one of K labels out, and a metric that matches the cost of a mistake.

## Images as tensors

PyTorch stores image batches as `(batch, channels, height, width)`. A batch of 64 greyscale 28×28 images is `(64, 1, 28, 28)`. Colour images have 3 channels.

Images are independent of each other, so shuffling them before a split is usually fine. Do not shuffle a time series the same way.

Look at a few images from each class before training. Check class balance, image sizes, and shortcuts, such as a background colour that happens to match the label.

A useful baseline is logistic regression on flattened pixels. It treats neighbouring pixels as unrelated numbers. If a convolutional network beats that baseline, the gain is evidence that local patterns mattered.

## What a convolution does

A convolution slides a small filter, often 3×3, across the image and reuses the same weights at every position. That builds in two assumptions: nearby pixels relate, and a pattern means the same thing wherever it appears.

Because the weights are shared, the parameter count does not grow with image size.

```text
Conv2d parameters = C_out × (K × K × C_in + 1)
Linear parameters = (n_in + 1) × n_out
```

`C_out` is the number of filters. `K` is the filter width. `C_in` is the number of input channels. The `+ 1` is one bias per filter or per output unit.

**Max pooling** keeps the largest value in each small block. Height and width shrink. The layer has no learned parameters. It keeps "was this pattern nearby?" and drops the exact position. That helps classification and would hurt a model that must say exactly where an object is.

**Flatten** lays the maps out as one row per image, ready for a linear layer.

## Where the parameters sit

Input `(1, 28, 28)`.

- `Conv2d(1 → 16, K=3, padding=1)`: `16 × (9 + 1) = 160` parameters, output `(16, 28, 28)`.
- `MaxPool(2)`: `(16, 14, 14)`, no parameters.
- Flatten: `16 × 14 × 14 = 3,136` features.
- `Linear(3136 → 10)`: `3,137 × 10 = 31,370` parameters.

The convolution does the visual work with 160 weights. The linear layer holds almost all of the rest. That pattern is common in small classifiers.

## Metrics still matter

Read a confusion matrix, not only accuracy. If one class is rare, a model can look accurate while missing that class entirely. Compare every model with a simple baseline on the same test images.

Next: [Time series and forecasting without leakage](/05-neural-nets/time-series/).
