---
title: Capstone and checklist
description: Build a small command-line tracker in vertical slices, then review the result.
sidebar:
  order: 7
---

Build a small command-line expense tracker from an empty folder, in vertical slices.

- Slice 1: `add 12.50 lunch` and `list`
- Slice 2: totals by category
- Slice 3: save and load between runs

For each slice:

- a user story with acceptance examples
- tests written from the examples, seen failing first
- one commit per change
- a merge request description with why, what, evidence, and risks

Then ask a coding agent for slice 4, a monthly report, using the five-part request from [Working with coding agents](/03-software-engineering/coding-agents/). Review its diff as you would a teammate's, and write down every change you asked for.

**You have the topic when** you can explain, without notes, why each module boundary is where it is, and a stranger can add slice 5 by editing one module and one test file.

## Checklist

- I can state abstraction, coupling, and cohesion as questions and use edit count to judge a design.
- I can name the coupling form in a code sample and give the looser alternative.
- I can predict exactly what is in the working tree, staging area, local repository, and remote after a sequence of Git commands.
- I can resolve a conflict by combining intentions, and explain why revert beats rewriting shared history.
- I can run the seven-step evidence loop and say why a bare `except` is a defect.
- I can choose tests by risk, prove a test can fail, and say what a green pipeline does not show.
- I can write a user story, acceptance examples, and boundaries from a vague wish.
- I can write a five-part request to a coding agent and review its diff independently.

## Where to go next

- [Git as a history of snapshots](/02-python-git/git-history/) if the Git checklist items are still shaky.
- Later modules on deployment and agents reuse these ideas with models, data, and tools. Those pages are still stubs: [MLOps, model hosting and deployment](/12-mlops/) and [Agents and tool use](/10-agents/).
