---
title: "Practice: environment and software engineering"
description: Fresh practice questions on terminals, Git, tests, and design.
sidebar:
  order: 4
---

These questions were written for this site. They are not copied from any exam. Write an answer before you open the reveal.

<details>
<summary>You type `pwd` and see `/mnt/c/Users/you`. Where are you, and where should project files live?</summary>

You are in a Linux shell, looking at the Windows user folder. Project files should live under your Linux home, such as `~/projects`, because working on the Windows drive from WSL is slower and causes more path mistakes.

</details>

<details>
<summary>A file is in Windows Downloads. Give the Ubuntu path you would copy from.</summary>

`/mnt/c/Users/<you>/Downloads/`, with your Windows username in place of `<you>`. Copy it into a folder under `~/` before you work on it.

</details>

<details>
<summary>`git push` says everything is up to date, but your latest edit is missing on the remote. What probably happened?</summary>

The edit was never committed, or it was made after `git add`. `git status` and `git diff` show working-tree changes that a push does not send.

</details>

<details>
<summary>A function reads `date.today()` inside itself. Why is that harder to test, and what is the design fix?</summary>

The clock is a hidden dependency. Pass `today` in as an argument so a test can choose the boundary day, and so the function's needs are visible in its signature.

</details>

<details>
<summary>A test asserts `total(items) == sum(items)`. Why can that test pass even when `total` is wrong?</summary>

If `total` is implemented as `sum`, the test compares a function with itself. Write the expected number from the requirement, such as `total([3, 4]) == 7`.

</details>
