---
title: MLOps, model hosting and deployment
description: Configuration, logs, containers, data gates, and serving a model within a memory budget.
sidebar:
  order: 0
---

A notebook result is a claim about one machine on one day. Production asks the same code to run anywhere, to be configured without edits, to explain itself when it fails, and to use data that is what it claims to be. Serving a model adds a memory budget: weights once, and a cache for every token of every user.

## Pages

1. [Configuration, logging and containers](/12-mlops/config-logging-containers/)
2. [Data you can trust](/12-mlops/data-you-can-trust/)
3. [Hosting a model](/12-mlops/hosting-a-model/)
4. [Self-check](/12-mlops/self-check/)

This module applies [software engineering](/03-software-engineering/) to models and data. Cost and traces continue in [module 11](/11-safety-observability/).
