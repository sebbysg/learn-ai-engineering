---
title: Installing WSL and Ubuntu
description: Install WSL 2, get a real Ubuntu, and avoid the Docker Desktop trap.
sidebar:
  order: 1
---

WSL (Windows Subsystem for Linux) lets a Windows laptop run a Linux system beside Windows. For this site, that Linux system should be **Ubuntu**.

Installing "WSL" is not the same as having Ubuntu. Check both.

## Install WSL 2

1. Open **PowerShell** as your normal user. You do not need to stay in PowerShell afterwards.
2. Run:

```powershell
wsl --install
```

3. Restart the computer if Windows asks you to.
4. After the restart, open PowerShell again and check what is installed:

```powershell
wsl --list --verbose
```

You want a line for Ubuntu, with version 2. A healthy result looks like this:

```text
  NAME      STATE           VERSION
* Ubuntu    Running         2
```

Microsoft's install notes live at [learn.microsoft.com/windows/wsl/install](https://learn.microsoft.com/en-us/windows/wsl/install).

## Get a real Ubuntu

On some machines the only Linux name in that list is `docker-desktop`. Docker Desktop creates that environment for itself. It is not a workspace. Files there can disappear when Docker Desktop updates, and the prompt often shows you as `root` in `/root`.

If Ubuntu is missing:

```powershell
wsl --install -d Ubuntu
wsl --set-default Ubuntu
```

Then run `wsl --list --verbose` again and confirm Ubuntu is the default (the `*` next to its name).

## First launch

Open **Ubuntu** from the Start menu. The first launch asks for a UNIX username and password. That account lives only inside Ubuntu. It is not your Windows password. The password will not show characters as you type. That is normal.

A good prompt looks like:

```text
you@YOUR-PC:~$
```

Then run:

```bash
pwd
```

You want `/home/you`, not `/mnt/c/Users/you`.

:::caution[Open Ubuntu, not a generic WSL shortcut]
A generic "WSL" launcher sometimes starts in your Windows user folder. The Ubuntu app from the Start menu is the safer habit. After it opens, `pwd` should print your Linux home.
:::

## After Ubuntu works

Stay in the Ubuntu window for the commands in the rest of this module. PowerShell is for Windows jobs, such as `wsl --list --verbose`. Linux commands typed into PowerShell fail in confusing ways.

Next: [Terminal basics and paths](/01-environment/terminal-and-paths/).
