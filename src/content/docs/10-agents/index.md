---
title: Agents and tool use
description: Workflows versus agents, the harness, stopping rules, memory, and multi-step designs.
sidebar:
  order: 0
---

An agent is a loop. The model proposes the next step. The harness decides what actually runs, what the model may see, and when to stop. Most agent failures are harness failures: a rule left only in the prompt, a missing stopping rule, a result dropped from context, or a value trusted without checking.

## Pages

1. [Workflow or agent](/10-agents/workflow-or-agent/)
2. [Tools, the loop and stopping rules](/10-agents/tools-loop-and-stopping/)
3. [Context, memory and architectures](/10-agents/context-memory-architectures/)
4. [Self-check](/10-agents/self-check/)

Every cost and retry habit from [module 7](/07-calling-llms/) is multiplied by the number of loop steps. Retrieval from [module 8](/08-rag/) becomes one tool among several.
