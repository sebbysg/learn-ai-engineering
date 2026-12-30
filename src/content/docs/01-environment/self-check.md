---
title: "Self-check: developer environment"
description: Short questions on WSL, paths, file movement, and SSH keys.
sidebar:
  order: 6
---

Write an answer before you open the reveal.

<details>
<summary>`wsl --list --verbose` shows only `docker-desktop`. Do you have Ubuntu?</summary>

No. Docker Desktop's environment is not a workspace. Install Ubuntu with `wsl --install -d Ubuntu`, set it as the default, and open the Ubuntu app. `pwd` should print a path under `/home`.

</details>

<details>
<summary>A CSV is in Windows Downloads. What Ubuntu path do you copy from?</summary>

`/mnt/c/Users/<you>/Downloads/`, using your Windows username. Copy the file into a folder under `~/` before you work on it.

</details>

<details>
<summary>Why does a path that works in Ubuntu not find the same file on a remote workspace?</summary>

The workspace is another machine. Copy the file with the editor, `scp`, or Git. A laptop path does not reach it.

</details>

<details>
<summary>`ssh -T` says `Permission denied (publickey)`. What are the first checks?</summary>

Confirm you are on the machine that should hold the key, that the public key on the Git host matches `~/.ssh/id_ed25519.pub`, and that the remote URL uses SSH. `git status` does not test access. Use `git fetch` or `ssh -T`.

</details>
