---
title: Cleaning and features
description: Fix missing values and labels, then build features without leaking the test set.
sidebar:
  order: 2
---

Cleaning is a set of decisions, not a ritual. Write each decision down: what you changed, and why a later reader should trust it.

## Missing values

First ask *why* a value is missing. A blank `tip` might mean zero. A blank `customer_id` might mean a walk-in. Filling both with the column mean would invent facts.

Common choices:

| Situation | A reasonable first move |
| --- | --- |
| A few rows missing a key field | Drop those rows, and say how many |
| A numeric column with some gaps | Fill with the median, fitted on training data only |
| A category with some gaps | Fill with a new label such as `unknown` |
| Most of a column is empty | Drop the column, or go back to the source |

Fit any fill value on the training rows only. If you compute the median on the whole table, the test rows have already influenced the training features.

## Labels that mean the same thing

Real tables contain spelling variants. `FOUR ROOM` and `4 ROOM` may be the same category. `Yes`, `Y`, and `yes` often are too. Standardise them before encoding.

```python
df["member"] = df["member"].str.strip().str.lower().map(
    {"yes": "yes", "y": "yes", "no": "no", "n": "no"}
)
```

Count the values before and after. If a rare label vanishes, you may have merged two things that were actually different.

## Features a model can use

Models need numbers. Categories become numbers by encoding.

- **One-hot encoding** makes one yes/no column per category. Safe for linear models. Can explode if a column has hundreds of values.
- **Ordinal encoding** maps ordered labels to 0, 1, 2. Only use it when the order is real, such as small, medium, large.
- **Target encoding** replaces a category with the average target for that category. It leaks unless it is fitted inside the training fold.

Scaling puts numeric columns on a similar range. Linear models, SVMs, k-nearest neighbours, and regularisation penalties all care about scale. Trees mostly do not.

```python
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)
```

`fit` learns the mean and spread. `transform` applies them. Never `fit` on the test set.

## Split before you get clever

A typical split:

1. Hold out a test set and do not look at it until the end.
2. Split the rest into training and validation, or use cross-validation on the training portion.
3. Fit cleaning, encoding, and scaling on training folds only.

For dated rows, split by time. A random split lets the model see next week's pattern while "predicting" this week.

:::note[What tripped me up]
<span class="draft-badge">draft</span>

Filling missing values before the split felt like harmless cleaning. The fill value had already seen the test rows. I now fit every cleaning step on the training rows only.
:::

Next: [Regression, classification and the main algorithms](/04-data-ml/models/).
