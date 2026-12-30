---
title: Debugging as evidence
description: Reproduce, reduce, observe, and fix the cause rather than the symptom.
sidebar:
  order: 3
---

A bug is a gap between what you believe the program does and what it does. Debugging closes the gap with evidence, not with hopeful edits. Changing code until the symptom disappears can hide the cause and leave a second, quieter bug.

The evidence loop:

1. **Reproduce.** Write down the exact command, input, environment, expected result, and actual result. If you cannot reproduce it, you cannot know it is fixed.
2. **Reduce.** Find the smallest input that still fails.
3. **Observe.** Read the traceback from the last line up. Inspect state. Add one focused log line or breakpoint.
4. **Hypothesise.** Name one cause, and the result that would confirm or reject it.
5. **Test the hypothesis.** Change one condition.
6. **Fix the cause** with the smallest change that restores the rule.
7. **Prevent regression** with a test that fails before the fix and passes after.

**Where the error is raised is not always where the defect began.** A `KeyError` in the report may come from the loader writing the wrong key. Trace the bad value backwards to the first broken assumption.

## Worked example: works on my machine, fails in CI

Tests pass locally and fail in the pipeline with `FileNotFoundError: config.yaml`. The first question for this symptom is "what exists only locally?" Candidates include an uncommitted file, a package installed by hand, and a path that depends on the current folder.

`git status` shows `config.yaml` untracked. The fix is not to wrap the open in `try`. Commit a safe default config, or create it in the pipeline, and load it by a path relative to the package, not the shell's folder.

## Build it yourself

:::tip[Exercise: the silent failure]
This loader "works", but the task count is sometimes too low. Find the defect and fix it properly.

```python
def load(path):
    tasks = []
    for line in open(path):
        try:
            tasks.append(parse(line))
        except:
            pass
    return tasks
```
:::

<details>
<summary>Model answer</summary>

The bare `except: pass` turns every parse failure, and even a typo inside `parse`, into a silently dropped task. Catch only the specific error you can handle, and make the loss visible:

```python
def load(path):
    tasks, bad = [], []
    with open(path, encoding="utf-8") as f:
        for n, line in enumerate(f, 1):
            try:
                tasks.append(parse(line))
            except ValueError as e:
                bad.append((n, str(e)))
    if bad:
        log.warning("skipped %d malformed lines: %s", len(bad), bad[:5])
    return tasks
```

Whether to skip or stop is a requirement decision. What is never right is losing data without a trace.

</details>

## Misconceptions

- **"Adding prints is unprofessional."** A temporary print that answers one question is fine. Leaving it in the final diff is not. Lasting information belongs in `logging`.
- **"Validation means checking the type."** Check syntax (is it shaped like a date?) and meaning (is the end after the start?) at every trust boundary: files, user input, environment variables, and network responses.

<details>
<summary>Check yourself: an intermittent test failure appears only when the full suite runs, never alone. What is your first hypothesis, and how do you test it?</summary>

Shared state between tests: one test leaves a file, a global, or a database row that another depends on. Run the failing test after each other test in turn, or in random order, to find the pair. Then make each test set up and clean up its own state.

</details>
