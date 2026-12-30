---
title: Regression, classification and the main algorithms
description: What the common tabular models do, and how to choose among them.
sidebar:
  order: 3
---

**Regression** predicts a number, such as a price or a duration. **Classification** predicts a class, such as refund or no refund. The same table can support either task. The target and the metric decide which one you are doing.

Always start with a naive baseline: the mean for regression, the most common class for classification. A model that cannot beat that baseline is not ready.

## Five algorithms worth knowing

| Algorithm | How it decides | Strength | Weakness |
| --- | --- | --- | --- |
| Linear regression | Weighted sum of features, plus a constant | Fast, readable, hard to overfit on simple data | Only straight-line relationships |
| Logistic regression | The same sum, squashed into a probability | Strong baseline, readable weights | Straight decision boundary |
| Decision tree | A chain of yes/no questions | Readable rules, mixed types, no scaling | Overfits, and small data changes can rewrite the tree |
| Support vector machine | The boundary with the widest gap between classes | Works with many features and few rows | Slow on large tables, needs scaling |
| k-nearest neighbours | Vote of the k most similar training rows | Nothing to train | Slow to predict, needs scaling, weak when there are many features |

Logistic regression is a classifier despite the name. The sigmoid turns any score into a number between 0 and 1:

```text
p(class 1) = 1 / (1 + e^-(w · x + b))
```

A tree grows by picking, at each step, the question that most reduces impurity. One common impurity measure is Gini:

```text
Gini = 1 - sum over classes of (share of that class)^2
```

A pure node has Gini 0. A node that is half and half has Gini 0.5.

### A split you can check by hand

Ten applications: 6 repaid, 4 defaulted. Gini = 1 - (0.6² + 0.4²) = 0.48.

Split on "income above 4,000". Left: 5 repaid, Gini 0. Right: 1 repaid and 4 defaulted, Gini = 1 - (0.2² + 0.8²) = 0.32. Weighted Gini = 0.16. Impurity fell from 0.48 to 0.16, so this question is a useful first split.

## Bias, variance and regularisation

| What you see | Name | What to try |
| --- | --- | --- |
| Poor on training and on validation | Underfitting | A more flexible model, better features, less regularisation |
| Strong on training, clearly worse on validation | Overfitting | More data, a simpler model, regularisation, fewer features |

Regularisation adds a penalty for large weights. Ridge (L2) shrinks weights smoothly. Lasso (L1) can push some weights to exactly zero, which drops those features. Scale first: the penalty treats every weight alike, so a feature measured in large units gets an unfairly small weight.

## Ensembles

A **random forest** builds many deep trees on resampled rows and averages them. Each split sees only a random subset of features, so the trees make less similar mistakes. Adding more trees does not usually hurt.

**Gradient boosting** builds shallow trees one after another. Each new tree is fitted to what the current model still gets wrong. A learning rate adds only a fraction of each tree. Too many trees, or too high a learning rate, will overfit, because later trees start fitting noise.

On ordinary tables, a practical default is: naive baseline, then logistic or linear regression, then gradient boosting. Keep the one that wins on validation data by enough to justify the extra complexity.

## Choosing

Ask these before you pick a model:

- Must a person be able to explain one prediction? Prefer a linear model or a shallow tree.
- How many rows and columns? kNN and SVMs struggle on very large tables.
- Are the features mixed types? Trees cope with less preparation.
- Is the relationship likely curved? A linear model will underfit unless you add features.

Next: [Metrics, imbalance, tuning and pipelines](/04-data-ml/metrics-tuning-pipelines/).
