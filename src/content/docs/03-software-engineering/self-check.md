---
title: "Self-check: software engineering for AI"
description: Short questions on design, tests, debugging, and review.
sidebar:
  order: 8
---

Write an answer before you open the reveal.

<details>
<summary>A due-date rule is copied into three files. A grace period is added to only two of them. What design problem is this?</summary>

The rule has no single home. Callers depend on the copied check instead of one operation. Put the rule in one place so the next change is one edit.

</details>

<details>
<summary>Why should a refactor commit avoid also changing behaviour?</summary>

If the output changes, a reviewer cannot tell whether the change is the intended fix or a mistake in the refactor. Keep structure changes and behaviour changes separate.

</details>

<details>
<summary>A test has never been seen to fail. What should you do before trusting it?</summary>

Break the behaviour on purpose and confirm the test fails for the right reason. A test that cannot fail does not protect anything.

</details>

<details>
<summary>An agent says all checks passed. What evidence is still missing?</summary>

Your own run of the checks, in a clean working tree, plus a read of the tests against the requirement. The agent's summary is not independent evidence.

</details>
