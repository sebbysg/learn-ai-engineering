---
title: Metrics, imbalance, tuning and pipelines
description: Choose a metric, handle a rare class, and search hyperparameters without leakage.
sidebar:
  order: 4
---

A score is only useful if it matches the decision the model will feed. Accuracy is a poor lead metric when one class is rare: a model that never predicts the rare class can still look accurate.

## Classification metrics

From a confusion matrix, with rows as the true class and columns as the predicted class:

| Metric | Meaning |
| --- | --- |
| Precision | Of the cases you flagged, how many were right |
| Recall | Of the cases that were really positive, how many you found |
| F1 | A balance of precision and recall |
| PR-AUC | Ranking quality when positives are rare |

Lead with recall when a miss is costly. Lead with precision when a false alarm is costly. If a team can only review 50 alerts a day, precision among those 50 matches the real workload.

For regression, mean absolute error is easy to explain. Root mean squared error punishes large misses more. R² compares the model with always predicting the mean.

## Imbalance

When the positive class is rare:

- Try class weights first. They are cheap.
- Oversampling copies rare rows and can overfit to the copies.
- Undersampling throws majority rows away.
- Synthetic methods such as SMOTE can invent unrealistic rows.

Resample **training data only**. Validation and test sets must keep the real class balance, or the score describes a world that does not exist.

The decision threshold is separate from training. A model can output a probability; 0.5 is only a default cut-off. Choose the threshold on validation data, using the cost of each error and the number of cases a team can actually handle.

## Tuning without leakage

Parameters are learned, such as weights. Hyperparameters are set before training, such as tree depth, `k`, or regularisation strength.

Train to fit. Validate to choose. Test once.

Cross-validation splits the training data into k folds, trains k times, and averages the held-out scores. Use it when data is scarce.

Grid search tries every combination you listed. Random search samples combinations and often finds good settings sooner for the same budget, because only a few hyperparameters matter much.

:::caution[Fit preprocessing inside the fold]
If you scale or encode the whole table and then cross-validate, each validation fold has already influenced the training features. Put scaling and encoding inside a pipeline so they are refitted on each training fold.
:::

```python
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV, StratifiedKFold
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

pre = ColumnTransformer(
    [
        ("num", StandardScaler(), num_cols),
        ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols),
    ]
)
pipe = Pipeline([("pre", pre), ("clf", LogisticRegression(max_iter=2000))])
search = GridSearchCV(
    pipe,
    {"clf__C": [0.01, 0.1, 1, 10]},
    cv=StratifiedKFold(5, shuffle=True, random_state=0),
    scoring="average_precision",
)
search.fit(X_train, y_train)
```

The test set is scored once, at the end, with `search.best_estimator_`.

## Unsupervised learning, briefly

Clustering looks for groups when you have no labels. k-means is fast and assumes round clusters. DBSCAN finds dense regions and marks sparse points as noise. Scale first. A cluster is a hypothesis until someone who knows the domain agrees it means something.

PCA compresses columns into fewer axes. t-SNE and UMAP are for pictures: they keep neighbours near each other, and the gaps between groups on the plot are not reliable distances.

Next: [Self-check](/04-data-ml/self-check/).
