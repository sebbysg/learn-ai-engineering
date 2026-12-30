---
title: SSH keys
description: Create a key, add the public half to a Git host, and fix Permission denied.
sidebar:
  order: 5
---

Git over SSH uses a key pair:

- The **private** key stays on the machine that will connect. Never paste it into a chat, a ticket, or a repository.
- The **public** key is safe to add to GitHub, GitLab, or another Git host.

Create keys in the environment that will run `git push` or `git pull`. A key in Ubuntu does not automatically exist on a remote workspace, and the reverse is also true.

## Create a key

In Ubuntu, or in the workspace terminal:

```bash
ssh-keygen -t ed25519 -C "you@example.com"
```

Press Enter to accept the default path, `~/.ssh/id_ed25519`. A passphrase is optional. If you set one, you will type it when the key is used, unless an agent remembers it.

Print the **public** key:

```bash
cat ~/.ssh/id_ed25519.pub
```

The line starts with `ssh-ed25519`. Copy that whole line.

## Add the public key to the Git host

On GitHub: Settings → SSH and GPG keys → New SSH key.

On GitLab: Preferences → SSH keys.

Paste the public key and save.

## Test the connection

GitHub:

```bash
ssh -T git@github.com
```

GitLab:

```bash
ssh -T git@gitlab.com
```

Use the hostname of the Git server you actually use. The first connection asks you to confirm the host fingerprint. A successful GitHub test says you have authenticated, and that GitHub does not provide shell access. That second sentence is fine.

## Permission denied (publickey)

```text
git@github.com: Permission denied (publickey).
```

Work through this list:

1. You are on the machine that should own the key. `ls ~/.ssh` should show `id_ed25519` and `id_ed25519.pub`.
2. The public key on the Git host matches `cat ~/.ssh/id_ed25519.pub` exactly.
3. The remote URL uses SSH, not HTTPS. `git remote -v` should show `git@...`, not `https://...`.
4. `ssh -T` talks to the same host as the remote URL.

`git status` does **not** test access. It never contacts the server. Use `git fetch` or `git pull`.

## Keys and Coder workspaces

Some Coder setups let Git talk to a host through the workspace agent, using the SSH key stored on your Coder account. In that setup you may not need a separate `ssh-keygen` on the workspace. Other setups expect a normal key on the workspace, same as on the laptop. Follow the Git instructions for **your** Coder site and Git host.

If `git pull` fails after a workspace restart, rebuild, or duplicate:

- `git status` can still look healthy.
- An old `tmux` or `screen` session may still hold the previous workspace environment.
- Stop leftover sessions, reconnect, and test with `git pull`.

See the tmux note on [VS Code Remote](/01-environment/vscode-remote/).

If a helper command such as `coder gitssh` reports that you are not logged in, the workspace agent cannot use your Coder account yet. Log in with the Coder CLI on that workspace, or use a normal SSH key added to the Git host.

## What not to do

- Do not commit `id_ed25519` or any private key.
- Do not reuse a private key by copying it into chat.
- Do not put a private work email into examples you share. Use an address you are happy to show.

When SSH works, you can clone with a URL such as `git@github.com:you/project.git` and push without typing a password each time.
