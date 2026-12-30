---
title: "Practice: evaluation, agents, safety and delivery"
description: Fresh practice questions on evals, tool permissions, traces, hosting, and scope.
sidebar:
  order: 7
---

These questions were written for this site. Write an answer before you open the reveal.

<details>
<summary>A holdout score is 80% on 25 cases. Why quote the count as well as the rate?</summary>

Each case is worth 4 points. A small change in the rate can be one or two answers. The count shows how much weight the rate can bear.

</details>

<details>
<summary>A user claims to be an administrator and asks a tool for someone else's record. What should decide?</summary>

The permission check uses the logged-in session, not the claim in the message.

</details>

<details>
<summary>An error dashboard looks healthy, but many proposed actions are denied. What record is missing from the dashboard?</summary>

The permission decision. A denial can return normally, so it never appears in the error rate. Record decision and outcome as separate fields.

</details>

<details>
<summary>Why can a key-value cache limit users even when the weights fit easily?</summary>

Weights are stored once. The cache grows with every token of every active request. Long contexts and more users fill the memory the weights left.

</details>

<details>
<summary>A request says "build a chatbot." What do you ask before choosing a model?</summary>

What is going wrong today, who is affected, what outcome would count as success, what the system must never do, and what evidence would show it works. The chatbot is a proposed feature, not the outcome.

</details>
