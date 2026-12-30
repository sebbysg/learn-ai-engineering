---
title: Neural networks, computer vision and time series
description: How a network learns, why convolutions suit images, and how to forecast without leaking the future.
sidebar:
  order: 0
---

A neural network is a function with many adjustable numbers, called weights. Training is a search for weights that make a loss small. The same loop trains a small image classifier and, later, a language model.

Two habits carry through this module. Get a simple number to beat before you build anything. Measure that number the way the model will be used: unseen images, or later dates, never a shuffled future.

## Pages

1. [How a network learns](/05-neural-nets/training-loop/)
2. [Images and convolutional networks](/05-neural-nets/vision/)
3. [Time series and forecasting without leakage](/05-neural-nets/time-series/)
4. [Self-check](/05-neural-nets/self-check/)

Tabular problems usually still start in [module 4](/04-data-ml/). Use a network when the input has structure that a table of hand-made features would throw away, such as pixels in an image.

5. [Topic map](/05-neural-nets/topic-map/)
