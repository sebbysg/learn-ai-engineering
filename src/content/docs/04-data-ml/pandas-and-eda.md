---
title: Load a table and look at it
description: Read a CSV with pandas, check shape and types, and explore before modelling.
sidebar:
  order: 1
---

Exploratory data analysis, or EDA, means looking at the data before you model it. The goal is not a pretty chart. The goal is to notice the problems that would otherwise show up as a mysterious model score.

Use a small public or made-up table while you learn. Keep the file in your project folder, not in Downloads. If the file arrived on Windows, copy it into Linux first, as in [Moving files](/01-environment/moving-files/).

## Read the file

```python
import pandas as pd

df = pd.read_csv("data/cafe_sales.csv")
print(df.shape)
print(df.head())
print(df.info())
print(df.describe(include="all"))
```

`shape` is `(rows, columns)`. `head` shows the first rows. `info` shows types and missing counts. `describe` summarises numbers, and with `include="all"` it also summarises text columns.

If `read_csv` fails, check the path, the separator, and the encoding:

```python
df = pd.read_csv("data/cafe_sales.csv", sep=";", encoding="utf-8")
```

A file saved from Excel is sometimes `latin-1` or `cp1252`. Try those only after UTF-8 fails.

## Ask simple questions

- How many rows and columns?
- Which columns are numbers, and which are labels?
- How many values are missing in each column?
- Are there duplicate rows?
- What does the target column look like? For a price, is it skewed? For a category, is one class rare?

```python
df.isna().sum()
df.duplicated().sum()
df["drink"].value_counts(dropna=False)
df["price"].hist()
```

A histogram of a price often shows a long right tail. That matters later: a few expensive rows can dominate a squared-error score.

## Look at pairs, not only single columns

A single column can look fine while a pair is broken. Plot or tabulate the target against the features you expect to matter.

```python
df.groupby("drink")["price"].median()
df.plot.scatter(x="size_ml", y="price")
```

If two columns are almost copies of each other, a linear model will struggle to assign credit. If a feature is only known *after* the thing you want to predict, it is leakage. A column called `refund_issued` is a poor feature for predicting whether a sale will be refunded: it already contains the answer.

:::caution[Do not clean in place while exploring]
Keep a raw copy. Write cleaning steps in a script or notebook cells you can rerun from the top. Exploring and silently editing the only copy is how mistakes become invisible.
:::

Next: [Cleaning and features](/04-data-ml/cleaning-and-features/).
