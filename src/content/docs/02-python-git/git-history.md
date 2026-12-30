---
title: Git as a history of snapshots
description: Working tree, staging, commits, remotes, conflicts, and safe undos.
sidebar:
  order: 5
---

Git is easier once you stop treating it as "save" and start treating it as a **graph of snapshots**. Each commit is a full snapshot plus a link to its parent or parents. A branch is not a copy of the files. It is a movable label that points at one commit. `HEAD` is the label for whatever you have checked out.

Most Git confusion is not knowing which of four places a change is sitting in.

| Place | What it holds | How a change gets there | How you check |
| --- | --- | --- | --- |
| Working tree | Files on disk as you edit them | Editing | `git diff` |
| Staging area | What the next commit will contain | `git add` | `git diff --staged` |
| Local repository | Commits on this machine | `git commit` | `git log --oneline --graph --all` |
| Remote | Commits shared on GitHub or GitLab | `git push` | `git status` after `git fetch` |

`git push` saying "Everything up-to-date" only describes the last row. Edits that were never staged are invisible to it.

## A conflict is two intentions on one line

Suppose two people edit the same line of `parser.py`. One adds a `delete` command. The other renames `mark` to `done`. Git cannot invent a combination, so it writes both versions with markers.

The markers show **where** the two intentions meet. They do not say which one is right. A good merge keeps both intentions: the parser now understands `delete` and `done`. Then you rerun the tests. A merge can break an assumption that neither branch broke alone. The other person's tests may still call `mark`.

## Try it

:::tip[Exercise: predict the state]
You edit `a.py`, run `git add a.py`, edit `a.py` again, then run `git commit -m "fix"` and `git push`. What does the remote contain, and what is left on your machine?
:::

<details>
<summary>Model answer</summary>

The remote has `a.py` as it was at `git add`. The second edit is still only in the working tree. `git status` shows `a.py` as modified, and `git diff` shows that second edit. Staging takes a snapshot of the file at that moment. It is not a promise to include later edits.

</details>

:::tip[Exercise: undo a pushed commit]
A commit that broke the login page was pushed to `main` an hour ago, and three teammates have already pulled it. How do you undo it, and why that way?
:::

<details>
<summary>Model answer</summary>

Use `git revert <commit>`. That adds a new commit that undoes the change. History other people already have stays intact, so their next pull simply brings the undo. Rewriting history with reset and a force-push would leave their copies pointing at commits that no longer exist on the remote. That is how teams lose work.

</details>

## Misconceptions

- **"A branch copies the project."** It is a pointer to one commit. Creating it is nearly free.
- **"Resolving a conflict means picking ours or theirs."** That throws away one intention. Read both sides and the common ancestor, combine them, remove every marker, and rerun the checks.
- **"A green pipeline on my branch means main will be green."** The merge commit is a new snapshot that no pipeline has run yet.

<details>
<summary>Check yourself: why is a recurring conflict in one file a design signal rather than bad luck?</summary>

If every feature has to edit the same dispatcher or list, that file holds a responsibility that belongs with each feature. Moving registration next to each command, so a new command adds a file rather than editing a shared one, removes the conflict and the coupling together.

</details>

:::note[What tripped me up]
<span class="draft-badge">draft</span>

`git status` looked like a health check for the remote. It never contacts the server. I now use `git fetch` or `git pull` when I need to know that access works.
:::

:::note[What tripped me up]
<span class="draft-badge">draft</span>

I treated `git add` as "save what I have now". It stores the file as it was at that moment. An edit after `git add` stays out of the commit until I add the file again.
:::

Next: [Branch and merge-request workflow](/02-python-git/git-workflow/). The design side of recurring conflicts continues in [Design for change](/03-software-engineering/design-for-change/).
