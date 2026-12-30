---
title: Data you can trust
description: Raw, cleaned and curated layers, validation gates, and when to stop a pipeline.
sidebar:
  order: 2
---

A silent upstream change hurts a model as much as a bad architecture, and it is harder to see. Make data movement reliable and visible.

## Three layers

| Layer | What it holds |
| --- | --- |
| Bronze | Raw data exactly as it arrived |
| Silver | Cleaned and consistent data |
| Gold | Curated, joined, ready for a model or a report |

Keep bronze untouched. If cleaning logic is wrong, you reprocess from bronze without calling a source that may have changed. Bronze is also the audit trail.

## Gates

A validation gate checks data against an agreed definition of clean before the next layer is saved.

The key judgement is stop or drop. Stop the pipeline when bad data signals an upstream change or would silently corrupt results, such as a schema change or many rows failing. Drop, warn, and continue when bad rows are few, isolated, and expected. Always log the count.

`pd.to_numeric(..., errors="coerce")` turns bad prices into missing values without complaint. Without a gate after it, a supplier who starts sending thousands separators can quietly wipe out a third of the prices, and a later drop of missing rows deletes them. Count the missing values the conversion introduced. Warn under a small threshold. Stop above it.

## Standards by use

| Purpose | Standard needed |
| --- | --- |
| Backup | Bronze: exact and complete |
| Exploration | At least silver |
| Reporting | Gold, with agreed definitions |
| A retrieval knowledge base | Gold, current, deduplicated, traceable, and free of personal data |
| An evaluation set | Highest: verified labels, kept apart from training data |

Before using data at all, check the licence and terms. Public is not the same as free to use. Check personal data and redistribution rights. Privacy rules depend on the place and the task. Treat them as a constraint to confirm, not as legal advice from this page.

Next: [Hosting a model](/12-mlops/hosting-a-model/).
