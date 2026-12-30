---
title: "Self-check: networks, vision and time series"
description: Short questions on training, convolutions and forecasting leaks.
sidebar:
  order: 4
---

Write an answer before you open the reveal.

<details>
<summary>Why must you call `optimizer.zero_grad()` before `loss.backward()` in the usual loop?</summary>

PyTorch adds new gradients to whatever is already stored. If you skip the clear, gradients from earlier batches pile up and the step uses the wrong totals.

</details>

<details>
<summary>A training loss falls for 40 epochs while validation loss rises after epoch 12. Is this a learning-rate problem?</summary>

Not mainly. The widening gap is overfitting. Keep the weights from the best validation epoch, or reduce capacity, add data, or regularise. A learning-rate change will not fix a model that is memorising the training set.

</details>

<details>
<summary>Why does a 3×3 convolution on a 28×28 image use far fewer weights than a linear layer that reads every pixel?</summary>

The convolution reuses one small filter at every position. Its parameter count depends on the filter size and the number of channels, not on the image width and height.

</details>

<details>
<summary>You forecast tomorrow's sales. Which fill is safe for a training feature: forward-fill, back-fill, or interpolation?</summary>

Forward-fill. It uses only the last known value. Back-fill and interpolation use values from after the gap, which will not exist when you make a real forecast.

</details>

<details>
<summary>A daily model is scored with a random 80/20 split and beats the seasonal baseline. What is wrong with the comparison?</summary>

The random split lets training rows sit after some test rows, so the model can use nearby future patterns. Split by time, and score the baseline on the same later period.

</details>
