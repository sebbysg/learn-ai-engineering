---
title: "Self-check: evaluating AI systems"
description: Short questions on golden sets, judges, and release decisions.
sidebar:
  order: 4
---

Write an answer before you open the reveal.

<details>
<summary>You looked at the holdout score, changed the prompt, and ran the holdout again. What do you now have?</summary>

A second development set. The holdout's job was to stay untouched by decisions. You need a fresh holdout for an honest final number.

</details>

<details>
<summary>A bot scores 70% on 20 questions. Why should the report also show the counts?</summary>

Each question is worth 5 points. A 10-point gap can be two answers. Counts show whether the difference is large enough to trust.

</details>

<details>
<summary>Why build failure categories from notes rather than from a list prepared in advance?</summary>

A prepared list sorts failures into boxes you already imagined. New kinds of failure get forced into the wrong box or ignored. Notes first let the real modes appear.

</details>

<details>
<summary>A public benchmark ranks a model first. Why might it still lose on your task?</summary>

The benchmark may not resemble your inputs, language, or format. It may have leaked into training data. It measures average performance, not your costly errors.

</details>
