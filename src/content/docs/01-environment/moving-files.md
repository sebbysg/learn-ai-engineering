---
title: Moving files between Windows, WSL and a remote workspace
description: Take a download from Windows into Ubuntu, then into a Coder workspace.
sidebar:
  order: 3
---

This is the page for the usual first snag: a CSV (or any file) lands in Windows Downloads, and the work happens in Linux.

There are two hops, and they are different:

1. Windows → Ubuntu on the same laptop.
2. The laptop → a remote workspace, such as one created with [Coder](https://coder.com/).

A path that works in Ubuntu does **not** reach a remote workspace. That workspace is another machine.

## Hop 1: a Windows download into Ubuntu

Browsers on Windows usually save to:

```text
C:\Users\you\Downloads
```

From Ubuntu, that same folder is:

```text
/mnt/c/Users/you/Downloads
```

Replace `you` with your Windows username.

### Copy the file into your Linux home

Open Ubuntu, then:

```bash
mkdir -p ~/data
cp /mnt/c/Users/you/Downloads/sales.csv ~/data/sales.csv
ls -l ~/data
```

`ls` should show `sales.csv`. From here on, work on the copy in `~/data`, not on the file still sitting in Downloads.

If the name has spaces:

```bash
cp "/mnt/c/Users/you/Downloads/sales data.csv" ~/data/sales.csv
```

### Open the Ubuntu folder from Windows

From an Ubuntu terminal, in the folder you care about:

```bash
explorer.exe .
```

File Explorer opens that Linux folder. You can drag files in or out.

You can also paste one of these into the File Explorer address bar:

```text
\\wsl$\Ubuntu\home\you
\\wsl.localhost\Ubuntu\home\you
```

Use your Ubuntu username, and the distro name from `wsl --list` if it is not `Ubuntu`.

### The other direction

To copy a result from Ubuntu back to Windows Downloads:

```bash
cp ~/data/summary.csv /mnt/c/Users/you/Downloads/summary.csv
```

Or drag it in the Explorer window opened with `explorer.exe .`.

:::note[Line endings]
Windows text files sometimes use different line endings from Linux. Git and most Python tools cope. If a script complains about `^M` or a mysterious `\r`, convert the file with `dos2unix` after installing it, or re-save the file from a Linux editor.
:::

## Hop 2: a laptop file into a Coder workspace

Coder is a product for remote development workspaces. Your organisation's Coder site, if you have one, is a deployment of that product. The steps below stay generic.

A workspace has its own disk. Copying a file into Ubuntu on the laptop does not put it on the workspace.

Pick one method.

### VS Code drag-and-drop or upload

1. Connect VS Code to the workspace. See [VS Code Remote](/01-environment/vscode-remote/).
2. Open the workspace folder in the Explorer pane.
3. Drag the file from the laptop into that pane, or use the upload action if your Coder or VS Code view offers one.
4. In the VS Code terminal, which is now a terminal **on the workspace**, run `ls` and confirm the file is there.

### `scp` after `coder config-ssh`

On the laptop, install the Coder command-line tool and log in to your Coder site, following Coder's own docs for your version. Then:

```bash
coder config-ssh
```

That writes SSH host entries for your workspaces. List workspaces if you need the name:

```bash
coder list
```

Copy a file from the laptop to the workspace:

```bash
scp ~/data/sales.csv coder.my-workspace:~/data/sales.csv
```

Or use Coder's copy command if your install provides it:

```bash
coder scp ~/data/sales.csv my-workspace:~/data/sales.csv
```

Then connect and check:

```bash
ssh coder.my-workspace
mkdir -p ~/data
ls -l ~/data
```

Host names and flags vary slightly by Coder version. If a command fails, run `coder scp --help` or `coder config-ssh --help` and match the help text.

### Git, when the file belongs in a repository

If the file is part of a project you are allowed to commit:

1. Put it in the project on the laptop.
2. Commit and push to the remote repository.
3. In the workspace, `git pull`.

Do not commit secrets, private data, or large raw dumps just to move them. Use `scp` or the editor upload for those.

## Check which machine has the file

After any copy:

```bash
pwd
ls -l
hostname
```

If `hostname` and the prompt still look like your laptop, you never left WSL. Connect to the workspace and look again.

Next: [VS Code Remote](/01-environment/vscode-remote/).
