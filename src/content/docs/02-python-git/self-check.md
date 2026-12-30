---
title: "Self-check: Python, environments and Git"
description: Short questions on Python, uv, kernels, and the branch workflow.
sidebar:
  order: 7
---

Write an answer before you open the reveal.

<details>
<summary>A notebook raises `ModuleNotFoundError` for pandas, but `uv add pandas` already succeeded. What do you check first?</summary>

Print `sys.executable` in the notebook. If that path is not the project's `.venv`, the kernel is a different Python. Select the project kernel, or register it, then restart the kernel and run the cells from the top.

</details>

<details>
<summary>Why commit `uv.lock` and leave `.venv` out of Git?</summary>

The lock file records the exact versions so another machine can recreate the environment with `uv sync`. `.venv` is a local install folder. It is large, machine-specific, and easy to rebuild.

</details>

<details>
<summary>You registered a kernel in Ubuntu on the laptop. Why might a remote workspace notebook not see it?</summary>

The kernel list belongs to the machine that runs the notebook. Register the environment again on the workspace.

</details>

<details>
<summary>Why start new work with `git switch -c` from an updated `main`, rather than committing on `main`?</summary>

The branch keeps the unfinished change off the shared line. Review happens on the branch, and `main` stays usable while the change is in progress.

</details>

<details>
<summary>`if not value:` is meant to catch a missing count. Why is that wrong when the count can be `0`?</summary>

`0` is treated as false, so a real zero looks missing. When you mean "not provided", write `if value is None:`.

</details>
