---
title: "Practice: data, networks and time series"
description: Fresh practice questions on leakage, metrics, training, and forecasting.
sidebar:
  order: 5
---

These questions were written for this site. Write an answer before you open the reveal.

<details>
<summary>You standardise every column on the full table, then run cross-validation. What leaked?</summary>

Each validation fold's mean and spread influenced the scaling of the training folds. Fit the scaler inside each training fold, preferably inside a pipeline.

</details>

<details>
<summary>A defect class is 4% of products. The model scores 96% accuracy. What should you ask next?</summary>

How many defects did it find? Always predicting "no defect" also scores 96%. Look at recall for the defect class and a confusion matrix.

</details>

<details>
<summary>Training loss keeps falling after epoch 15, and validation loss starts rising. What is the first response?</summary>

Overfitting. Keep the weights from the best validation epoch, or reduce capacity, add data, or regularise. This is not mainly a learning-rate problem.

</details>

<details>
<summary>A daily forecast uses a centred 7-day rolling mean and a random split. Name the leaks.</summary>

The centred window averages future days into each row. The random split lets later days sit in training beside earlier test days. Use a trailing window and a split by time.

</details>

<details>
<summary>Why does a 3×3 convolution use far fewer weights than a linear layer over the same image?</summary>

The same small filter is reused at every position. The weight count depends on the filter and the channels, not on the image width and height.

</details>
