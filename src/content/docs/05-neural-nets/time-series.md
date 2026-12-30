---
title: Time series and forecasting without leakage
description: Order, lag features, walk-forward validation, and the leaks that make a forecast look better than it is.
sidebar:
  order: 3
---

In a table, rows are often independent. In a time series, the rows are one thing measured at different moments. The order is the information.

Nearby readings are related. A series can have a trend, a seasonal cycle, and noise. Its behaviour can also change.

## Prepare the series

Store time as a datetime index, not as separate integers. Integers cannot be resampled cleanly, and 23:00 to 00:00 looks 23 apart.

Hour of day sits on a circle. Encoding it as a single number makes 23 and 0 look far apart. A sine and cosine pair places the hours on a circle. Sine alone is not enough: 03:00 and 09:00 can share a sine value, and cosine tells them apart.

```text
hour_sin = sin(2π × hour / 24)
hour_cos = cos(2π × hour / 24)
```

## Filling gaps

| Method | Uses | Safe for a forecasting feature? |
| --- | --- | --- |
| Forward-fill | The last known value | Yes. It uses only the past. Long gaps stay flat. |
| Back-fill | The next known value | No. It uses the future. |
| Interpolation | Values before and after the gap | No. It quietly uses the future. |

Plots and exploration can use any fill. Features used to train a forecast cannot. Fit any scaling on the training period only.

A z-score rule such as "above 3" is a poor outlier test on skewed daily sales. It flags the real busy days. Decide from context: physical limits, neighbouring sensors, and the cost of each wrong call.

## Split by time

Train on earlier dates. Test on the latest period. A random split lets the model lean on each test day's neighbours, including later ones, so the error looks better than real use.

**Walk-forward validation** trains on the past, tests on the next block, moves forward, and averages. The window can expand, keeping all history, or roll, keeping a fixed length when old data no longer matches the present.

If you forecast H steps ahead, a training row's target lies H steps after its date. Leave a gap of one horizon between training and test, or the last training targets fall inside the test period.

## Baselines first

| Baseline | Prediction | Strong when |
| --- | --- | --- |
| Naive | The last observed value | The series changes slowly |
| Seasonal naive | The value one season ago, such as the same weekday last week | The cycle is regular |
| Moving average | The mean of the last few values | The series is noisy and has no strong cycle |

A fancier model must beat the best of these on the same period and the same metric, by enough to justify its cost.

## Features that exist at prediction time

To predict day `t + 7` from day `t`:

- Lag features must be at least 7 days before the target: lag 7, lag 14, and so on.
- A trailing 7-day mean ending at day `t` cancels the weekly cycle and leaves the level.
- Calendar features should describe the **target** date. The calendar is known in advance. A lag of 1 from the target date is day `t + 6`, which has not happened yet when you forecast on day `t`.

A centred rolling window averages future days into the row. That is leakage.

Tree models can learn from this table of lags. They tend to flatten peaks and to react a step late at turning points, because the strongest features are recent values that still describe the old direction.

## Choosing a tool

| Input and output | Start with |
| --- | --- |
| Image in, label out | A simple baseline, then a convolutional network |
| Short numeric history | A seasonal baseline, then classical forecasting |
| Table of features | Gradient-boosted trees |
| Fixed-layout documents | Rules, plus OCR if the page is scanned |

Name the missing fact that would change the choice: how much labelled data exists, whether data may leave the organisation, and what a wrong answer costs.

:::note[What tripped me up]
<span class="draft-badge">draft</span>

A random split is a habit from ordinary tables. On dated rows it lets training data sit after the test day, so the score looks better than a real forecast. I now split by time before I compare models.
:::

Next: [Self-check](/05-neural-nets/self-check/).
