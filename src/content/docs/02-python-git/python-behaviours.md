---
title: Python behaviours to know cold
description: Names, mutable defaults, division, generators, truthiness, and sorting.
sidebar:
  order: 2
---

Most surprising Python behaviour comes from two facts. **Names point to objects**, so assignment never copies. And **some expressions run once**, so a default argument is created when the function is defined, not each time it is called.

| Snippet | Result | Why |
| --- | --- | --- |
| `def f(x, items=[])`, called twice | The same list grows | The default is created once. Use `items=None`. |
| `b = a; b.append(4)` | `a` changes too | Two names, one list. Copy with `a.copy()`. |
| `-7 // 2` | `-4` | Floor division rounds towards minus infinity. |
| `-7 % 3` | `2` | The result takes the divisor's sign. |
| `sum(g)` twice on a generator | The second result is `0` | A generator is used up after one pass. |
| `not [0]` | `False` | A non-empty list is truthy. Test `x is None` for missing. |
| `s = nums.sort()` | `s` is `None` | In-place sort. `sorted()` returns a new list. |
| `round(2.5)` | `2` | Halves round to the nearest even number. |

## Try it

:::tip[Exercise: predict, then explain]
What does this print, and why?

```python
def add(task, todo=[]):
    todo.append(task)
    return todo
print(add("a"), add("b"))
```
:::

<details>
<summary>Model answer</summary>

It prints `['a', 'b'] ['a', 'b']`. Both calls share the one default list created at definition, and both return that same object, so by the time `print` runs it holds both items.

Fix:

```python
def add(task, todo=None):
    todo = [] if todo is None else todo
    todo.append(task)
    return todo
```

</details>

<details>
<summary>Check yourself: why is `if not value:` a bug when `value` can legitimately be `0`?</summary>

`0`, `""`, `[]` and `None` are all falsy, so a real zero is treated as missing. When you mean "not provided", write `if value is None:`.

</details>

:::note[What tripped me up]
<span class="draft-badge">draft</span>

A default list looked like a fresh empty list on every call. It is created once, when the function is defined, so later calls can keep adding to the same list. I now use `None` and create the list inside the function.
:::

Next: [Environments with uv](/02-python-git/uv-environments/).
