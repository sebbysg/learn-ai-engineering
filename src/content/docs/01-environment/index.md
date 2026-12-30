---
title: Your developer environment
description: Windows, WSL, Ubuntu, a remote workspace, and how files move between them.
sidebar:
  order: 0
---

Most AI engineering work happens in Linux. On a Windows laptop that usually means three places that look similar and are not the same machine:

1. **Windows** — the browser, File Explorer, and the Downloads folder.
2. **Ubuntu inside WSL** — a real Linux system on the same laptop.
3. **A remote workspace** — another Linux machine, often reached through a product such as Coder.

A file is not "on your computer" in one sense. It is in one of those places. This module is about knowing which place you are in, and how to move a file on purpose.

## Pages in this module

1. [Installing WSL and Ubuntu](/01-environment/install-wsl-ubuntu/)
2. [Terminal basics and paths](/01-environment/terminal-and-paths/)
3. [Moving files between Windows, WSL and a remote workspace](/01-environment/moving-files/)
4. [VS Code Remote](/01-environment/vscode-remote/)
5. [SSH keys](/01-environment/ssh-keys/)
6. [Self-check](/01-environment/self-check/)

Work through them in order the first time. After that, the file-movement page is the one people come back to.

:::tip[Keep working files in your Linux home]
In Ubuntu, keep project files in `~/` (your home folder). Working directly on the Windows drive, under `/mnt/c`, is slower and causes more path trouble.
:::

6. [Topic map](/01-environment/topic-map/)
