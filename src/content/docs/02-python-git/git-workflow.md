---
title: Branch and merge-request workflow
description: Clone, branch, commit, push, and open a merge request on GitHub or GitLab.
sidebar:
  order: 6
---

The [history page](/02-python-git/git-history/) explains what a commit and a branch are. This page is the daily loop: take a copy, make a branch, record the change, and ask for review.

GitHub calls the review request a pull request. GitLab calls it a merge request. The Git steps are the same.

## Start from an up-to-date main

```bash
git clone git@github.com:you/project.git
cd project
git switch main
git pull
```

Use the SSH URL if you set up a key in [SSH keys](/01-environment/ssh-keys/). `git pull` updates your local `main`. Do the new work on a branch, not on `main`.

## Make the change on a branch

```bash
git switch -c fix-sales-path
# edit files
git status
git diff
git add src/load.py
git commit -m "fix: load sales from the project data folder"
git push -u origin fix-sales-path
```

A useful commit is one purpose, with a message that says why. `git status` before the commit shows what will be left behind. Staging takes a snapshot at `git add`. A later edit needs another `git add`.

## Open the review request

On GitHub, open the repository and use **Compare & pull request**. On GitLab, use **Create merge request**.

The description should say:

- why the change exists
- what behaviour changed
- how you checked it
- what a reviewer should look at hardest

Do not merge your own change if the project expects a second person to review it. After review comments, commit the fixes on the same branch and push again. The open request updates.

## A simple conflict

If `main` moved while you worked:

```bash
git fetch origin
git switch fix-sales-path
git merge origin/main
```

If Git reports a conflict, open the file, read both sides, keep both intentions, remove the conflict markers, then:

```bash
git add path/to/file
git commit
git push
```

Rerun the checks after the merge. A conflict resolution can break a test that neither branch broke alone.

## After it lands

```bash
git switch main
git pull
git branch -d fix-sales-path
```

Delete the remote branch if the host did not delete it for you. Start the next change from the updated `main`.

Next: [Self-check](/02-python-git/self-check/).
