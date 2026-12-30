---
title: Configuration, logging and containers
description: Keep secrets out of Git, log evidence, and package the runtime so it runs the same way.
sidebar:
  order: 1
---

Code describes behaviour. Configuration describes the situation it runs in. Keep them apart so the same code runs in development and production without edits.

| What | Where |
| --- | --- |
| Secrets: keys, passwords, database addresses | Environment variable or a secrets manager |
| Simple settings that differ by environment | Environment variable |
| Nested settings: hyperparameters, paths, feature lists | A config file, versioned with the code |

A common pattern: the config file holds structure and defaults, and environment variables override values and supply secrets. A missing required secret should stop the program at start-up, before any partial writes.

A committed secret is never safe again. It lives in Git history and in every clone. Revoke and rotate it, then move it out of the code. Deleting the line in a later commit does not help.

## Logging as evidence

A print answers a question for you, now. A log answers questions for anyone, later.

| Level | Use it for |
| --- | --- |
| DEBUG | Detailed diagnostics |
| INFO | Expected progress, with counts |
| WARNING | Something unexpected but handled, such as a bad row skipped |
| ERROR | A function failed to do its job |
| CRITICAL | The program may not continue |

Logs that say `Loaded data`, `Trained`, `Saved` cannot explain a worse model. Logs that say how many rows arrived, how many failed a check, and how the validation score compares with the previous run point at the cause.

Use `logger.exception` inside `except` so the traceback is kept. Prefer `logger.info("Loaded %s rows", n)` to an f-string, so the message is built only if it will be written.

## Containers

A container packages the application with its runtime, so "it works on my machine" is less likely to depend on the host.

| Term | Meaning |
| --- | --- |
| Dockerfile | The recipe |
| Image | The read-only result of a build |
| Container | A running instance. Its writable layer is temporary |
| Registry | A store for sharing images by name and tag |

Copy the dependency file and install packages before copying the code. Editing code then reuses the slow install layer.

A server inside a container must bind to `0.0.0.0`. `127.0.0.1` means this container only, so traffic from the published port never arrives. If a request from inside the container works and a request from outside is refused, check the bind address.

`EXPOSE` documents a port. `-p` publishes it. Files written in the container vanish when the container is removed. Use a mount for anything that must last.

An image built for one CPU architecture can fail on another with an "exec format" error. Build for the server's architecture.

Compose describes several services in one file. On a shared network, containers reach each other by service name. Publish only the ports that outside traffic needs.

A production image should run as a non-root user, contain no secrets, and keep large model files on a mount rather than inside the image. A health check tells an orchestrator when the app is up.

Next: [Data you can trust](/12-mlops/data-you-can-trust/).
