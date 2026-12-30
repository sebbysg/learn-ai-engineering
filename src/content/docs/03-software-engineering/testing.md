---
title: Testing and continuous integration
description: Tests as executable claims, choosing cases by risk, and what a green run does not prove.
sidebar:
  order: 4
---

A test is an **executable claim**: given this state and input, when this behaviour runs, then this observable result follows. That is Arrange, Act, Assert. The value of a suite is the risk it covers, not the number of tests.

Choose cases for different risks: a normal case; a boundary such as empty, first, last, or an exact limit; invalid input and its recovery; a state change and what must stay unchanged; a previously reported failure.

**Watch it fail.** A test you have never seen go red might never be able to. Break the behaviour on purpose and confirm the test fails for the right reason. That is evidence about the test itself.

| Scope | Exercises | Diagnoses |
| --- | --- | --- |
| Unit | One behaviour with controlled collaborators | Local rules and edge cases |
| Integration | Real parts together | Contracts, such as code against a file format |
| End-to-end | The program through its user boundary | Whether the assembled flow works |
| Smoke | A short critical path in a clean environment | Whether it is basically usable |

**What a green run does not mean:** that every behaviour is tested, that the expectations are right, or that it works in environments you did not test. **Coverage** shows code that never ran. It cannot show that the code that ran was checked. Use it to generate questions, not as a target.

**Continuous integration** runs the recorded checks on every pushed revision in a clean environment. Problems that exist only on one machine surface early, and the team shares one visible result.

## Worked example: five tests for `mark`

`mark N` marks task N done. Five tests that each cover a different risk:

- mark task 1 of 3 (normal)
- mark the last task (boundary)
- `mark 99` gives a message and changes nothing (invalid input, state unchanged)
- `mark abc` gives a message (invalid syntax)
- marking an already done task leaves it done and says so (state change rule)

Five copies of "mark task 1" would cover one risk five times.

## Build it yourself

:::tip[Exercise: a test that cannot fail]
Why is this test worthless, and what would you write instead?

```python
def test_total():
    items = [3, 4]
    assert total(items) == sum(items)
```
:::

<details>
<summary>Model answer</summary>

It restates the implementation. If `total` is `sum`, the test compares a function with itself, so a shared misunderstanding passes. Write the expected value from the requirement, not from the code, and cover a risk:

```python
assert total([3, 4]) == 7
assert total([]) == 0
assert total([5, -2]) == 3  # if refunds exist
```

</details>

## Misconceptions

- **"100% coverage means fully tested."** Coverage measures execution, not assertion.
- **"Type hints stop bad values at runtime."** Python does not enforce hints. mypy checks consistency before the program runs, not business rules while it runs.
- **"Silence the linter warning to get green."** A targeted ignore with a reason records a decision. A blanket ignore deletes a category of evidence.

<details>
<summary>Check yourself: a coding agent writes the feature and its tests, and everything passes. What evidence is still missing?</summary>

Independent evidence that the tests encode the requirement rather than the implementation. Read the tests against the user story, break the behaviour on purpose to see them fail, add boundary and invalid cases the agent did not show, and run the checks yourself with a clean `git status`.

</details>
