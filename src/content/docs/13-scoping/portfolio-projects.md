---
title: Portfolio project ideas
description: Four generic projects that show retrieval, agents, served models, and a model gateway.
sidebar:
  order: 4
---

A portfolio project should prove a skill with evidence, not with a slide. The four ideas below are generic. Use public or synthetic data, invent your own example organisation, and keep private or assigned scenarios out of the repository.

## 1. A document helpdesk with an evaluation harness

Build a small question-answering service over a public policy or handbook you are allowed to use. Retrieve passages, answer only from them, cite the passage ids, and refuse when the answer is not in the documents.

What it proves: ingestion, chunking, a vector store, cited answers, and a labelled evaluation set with a holdout.

A useful extra is a review queue: answers that fail the citation check go to a person instead of to the user.

## 2. A service-desk agent with a policy gate

Build an agent that can look up a ticket, search a runbook, and draft a reply. Put a code gate in front of every tool. The gate validates arguments, checks permission from the signed-in session, and refuses actions the task does not allow. A person approves anything that would change a record or send a message.

What it proves: tool calling, the harness, stopping rules, and the difference between a workflow and an agent. Compare the agent with a fixed workflow on the same questions, by question kind and by cost per correct answer.

## 3. A served tabular model with monitoring

Train a small model that predicts a risk, such as late delivery, from features that exist at prediction time. Serve it behind an API. Keep a table of which features are available when. Add a test that fails if a future field leaks into training. Log predictions and watch for drift.

What it proves: leakage discipline, a baseline, a served model, and monitoring.

## 4. A model gateway

Put a small service in front of one or more model providers. It routes by task, falls back when a provider fails, enforces a budget, and logs tokens and cost per request. Retries stay around the model call, and side effects are not repeated.

What it proves: reliability and cost engineering. This piece can sit in front of the first two projects.

## How to present any of them

- The problem, the user, and what a wrong answer costs
- The baseline
- The held-out result, with counts
- One failure, with an example
- The next step aimed at that failure

Do not commit secrets, personal data, or someone else's assigned scenario. A public dataset and a README that a stranger can run are enough.

Next: [Self-check](/13-scoping/self-check/).
