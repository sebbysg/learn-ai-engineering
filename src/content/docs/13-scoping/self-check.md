---
title: "Self-check: scoping and system design"
description: Short questions on outcomes, testable requirements, and choosing an approach.
sidebar:
  order: 5
---

Write an answer before you open the reveal.

<details>
<summary>A sponsor asks for "an AI agent to automate quotes." What is missing before this is a scope?</summary>

The problem in today's numbers, the real users, a measurable outcome with a baseline, boundaries including what the system may do alone, evidence and pass marks, constraints, and the decision the sponsor will make. "Automate quotes" is a proposed feature, not an outcome.

</details>

<details>
<summary>Why rewrite "the assistant must be accurate" before building?</summary>

Accurate has no test. A checkable version names the question set, the pass mark, and what happens to questions the documents do not cover.

</details>

<details>
<summary>Most questions are about the same fifteen warehouse metrics. Should the first design be an agent that writes any SQL?</summary>

No. Start lower on the ladder: fixed queries or a dashboard for the common metrics, using the agreed definitions. Climb only for questions those queries cannot express, and keep generated queries validated and read-only.

</details>

<details>
<summary>Why is a demo on three hand-picked examples not evidence of feasibility?</summary>

Hand-picked examples avoid the messy cases where real systems fail. Feasibility needs representative and ugly samples, measured against agreed pass marks.

</details>
