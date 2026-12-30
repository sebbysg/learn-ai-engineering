---
title: "Self-check: data and classical ML"
description: Short questions on tables, leakage, metrics and models. Answers stay hidden until you open them.
sidebar:
  order: 5
---

Write an answer before you open the reveal. A rough sentence is enough.

<details>
<summary>A CSV loads with one column named `price` as text. What do you check first?</summary>

Look at a few raw values. Currency symbols, thousands separators, or a stray header row often make pandas treat the column as text. Fix the read or clean the strings, then convert with `pd.to_numeric`.

</details>

<details>
<summary>You fill missing ages with the median of the whole dataset, then split into train and test. What leaked?</summary>

The median used test rows. Those rows influenced a training feature. Compute the median on the training split only, then apply it to validation and test.

</details>

<details>
<summary>Fraud is 1% of rows. A model scores 99% accuracy. Why is that not a useful result?</summary>

Always predicting "not fraud" also scores 99% and finds no fraud. Look at recall, precision, and a confusion matrix, and compare with that naive baseline.

</details>

<details>
<summary>Training R² is 0.97 and validation R² is 0.55. What is the first diagnosis?</summary>

Overfitting. The model fits the training rows, including noise, and does not carry that fit to unseen rows. Try fewer features, stronger regularisation, or a simpler model, and check for a leaky feature that made training look too good.

</details>

<details>
<summary>Why does a pipeline belong inside cross-validation?</summary>

Each fold must fit its own scaler and encoder on that fold's training rows. If preprocessing is fitted once on all rows, validation scores are slightly, or badly, optimistic.

</details>

<details>
<summary>When would you prefer lasso over a slightly higher-scoring ridge model?</summary>

When you want a shorter list of features to collect, explain, and maintain. Lasso can set unused weights to zero. A small drop in score can be worth that simplicity.

</details>
