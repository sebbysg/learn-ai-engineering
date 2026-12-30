---
title: "Self-check: MLOps and model hosting"
description: Short questions on secrets, containers, data gates, and memory.
sidebar:
  order: 4
---

Write an answer before you open the reveal.

<details>
<summary>A key was committed and then deleted in the next commit. Is it safe?</summary>

No. Git history and every clone still hold it. Revoke and rotate the key, then load the new one from the environment or a secrets store.

</details>

<details>
<summary>A container is running. A request from your laptop to the published port is refused, but a request from inside the container works. What is the likely cause?</summary>

The app is bound to `127.0.0.1`. The inside request starts on that loopback address. The forwarded request arrives on the container's network interface, where nothing is listening. Bind to `0.0.0.0`.

</details>

<details>
<summary>Why keep a bronze copy of raw data?</summary>

If cleaning is wrong, you can reprocess from the original arrival without calling a source that may have changed. Bronze is also the audit trail.

</details>

<details>
<summary>Why does the key-value cache, rather than the weights, usually limit how many users fit?</summary>

Weights are paid once and shared. The cache is paid per token per user, so it grows with both concurrency and length until it fills whatever the weights left.

</details>
