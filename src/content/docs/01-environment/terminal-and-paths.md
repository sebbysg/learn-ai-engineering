---
title: Terminal basics and paths
description: Tell the shells apart, move around the filesystem, and read a path.
sidebar:
  order: 2
---

A terminal is a text window where you type a command and read the result. The hard part at the start is knowing **which** terminal you are in.

## Which one am I in?

| Where you are | Typical prompt | What it is |
| --- | --- | --- |
| PowerShell | `PS C:\Users\you>` | Windows shell |
| Ubuntu on the laptop | `you@YOUR-PC:~$` | Linux on this machine, via WSL |
| Remote workspace | `ubuntu@workspace:~$` or similar | Linux on another machine |

If a Linux command such as `ls` or `pwd` fails in PowerShell, you are in the wrong window. Open Ubuntu.

The same short command can also mean different things. `dir` is a Windows habit. `ls` is the Linux one. Learn the Linux set and use it in Ubuntu and in a remote workspace.

## Commands worth knowing cold

```bash
pwd                 # print the folder you are in
ls                  # list files
ls -la              # list everything, including hidden files
cd projects         # enter a folder
cd ..               # go up one folder
cd ~                # go home
mkdir notes         # make a folder
cp a.txt b.txt      # copy a file
mv a.txt notes/     # move or rename
rm notes/old.txt    # delete a file (no recycle bin)
cat README.md       # print a short file
less README.md      # read a long file; q quits
nano notes.txt      # edit a file; Ctrl+O saves, Ctrl+X exits
```

Two keys save a lot of time:

- **Tab** completes a file or folder name.
- **Ctrl+C** stops a command that is running or waiting.

`rm` does not ask twice and does not use the Recycle Bin. Read the path before you press Enter.

## Reading errors

Linux errors are usually literal. `No such file or directory` means the path is wrong, or you are in the wrong folder. `Permission denied` means this user cannot do that action. `command not found` means the program is not installed, or the name is mistyped.

Read the last line first, then check `pwd` and `ls`.

## Paths

A path is an address.

- `/` is the root of this Linux system.
- `~` is your home folder, usually `/home/you`.
- `.` is the current folder.
- `..` is the parent folder.
- `/mnt/c` is the Windows `C:` drive, seen from Ubuntu.

An **absolute** path starts at `/` or `~`:

```text
/home/you/projects/demo/data.csv
~/projects/demo/data.csv
```

A **relative** path starts from where you are now:

```text
data.csv
../shared/data.csv
```

Windows files show up under `/mnt/c`. A file in your Windows Downloads folder is typically:

```text
/mnt/c/Users/you/Downloads/data.csv
```

Replace `you` with your Windows username.

### Spaces and hidden files

If a name has a space, quote the path:

```bash
cd "/mnt/c/Users/you/My Documents"
```

A name that starts with a dot, such as `.bashrc` or `.ssh`, is hidden from plain `ls`. Use `ls -la`.

:::caution[Do not do project work in /mnt/c]
You can read Windows files from Ubuntu. Daily coding is happier in `~/projects` or another folder under your Linux home. The Windows drive is slower from WSL, and mixed paths cause more mistakes.
:::

Next: [Moving files between Windows, WSL and a remote workspace](/01-environment/moving-files/).
