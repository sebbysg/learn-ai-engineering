---
title: VS Code Remote
description: Connect VS Code to Ubuntu on the laptop, and to a remote workspace over SSH.
sidebar:
  order: 4
---

VS Code can edit files that are not on the Windows side of the laptop. The window looks the same. The label in the bottom-left corner tells you where the files and the terminal actually are.

Install the **Windows** build of VS Code from [code.visualstudio.com](https://code.visualstudio.com/). The Linux tools then run in Ubuntu or on the remote workspace.

## Connect VS Code to Ubuntu

1. In VS Code, install the **WSL** extension.
2. Open the Ubuntu app.
3. Go to your project folder and run:

```bash
cd ~/projects/demo
code .
```

VS Code reopens. The bottom-left corner should read **WSL: Ubuntu**.

4. With that window connected to Ubuntu, install the Python and Jupyter extensions **again**, using the "Install in WSL: Ubuntu" action if it appears.

Extensions install separately for Windows and for Ubuntu. A Python extension that exists only on the Windows side will not run your Ubuntu project.

### A quick check

In the Ubuntu-connected VS Code window, open the integrated terminal. `pwd` should print a Linux path such as `/home/you/projects/demo`. If it prints `C:\Users\...`, the window is still on Windows.

## Connect VS Code to a Coder workspace

A remote workspace is a second Linux machine. You can use the browser terminal, but a VS Code window connected over SSH is easier for real projects.

Two common routes:

1. **Coder extension.** Install the Coder extension in VS Code, sign in to your Coder site, and open the workspace from the extension view.
2. **SSH config.** On the laptop, run `coder config-ssh`, then in VS Code use **Remote-SSH: Connect to Host** and pick the `coder.workspace-name` entry.

After the window opens:

- The bottom-left label should show the SSH host, not WSL.
- Use **File → Open Folder** and open the project folder on the workspace, often under `/home/ubuntu` or another home path that workspace uses.
- Open the integrated terminal. Commands now run on the workspace.

:::tip[The integrated terminal follows the window]
If VS Code is connected to WSL, the terminal is Ubuntu on the laptop. If VS Code is connected over SSH, the terminal is the remote workspace. Check the label before you run install commands.
:::

## tmux on a remote workspace

A browser terminal often dies when the tab closes. `tmux` keeps a session alive on the machine:

```bash
tmux new -s work
# run the long job
# detach with Ctrl+B, then D
tmux attach -t work
```

One trap: a tmux session keeps the environment it started with. After a workspace restart, rebuild, or rename, an old session can still hold stale variables. New windows inherit that old environment. If Git or the workspace agent suddenly fails after a restart, list sessions with `tmux ls`, stop work that matters, then `tmux kill-server` and reconnect.

`echo $TMUX` is non-empty when you are inside tmux. For `screen`, check `echo $STY` and `screen -ls`.

Next: [SSH keys](/01-environment/ssh-keys/).
