---
title: Python essentials for AI work
description: Values, control flow, functions, files, and reading a traceback.
sidebar:
  order: 1
---

Later modules assume you can read a short Python script and change it. This page is the minimum that makes those scripts readable. It is not a full language course.

## Values and names

A name points at a value. Assignment does not copy a list.

```python
price = 12.5          # float
count = 3             # int
label = "refund"      # str
ok = True             # bool
missing = None        # no value
items = ["a", "b"]    # list, ordered and changeable
row = {"id": 7, "ok": True}  # dict, lookup by key
```

`print(type(price))` tells you what you have. `None` means "not provided". Check it with `is None`, not with `if not value`, because `0` and `""` are also treated as false.

## Decisions and loops

```python
if count == 0:
    print("empty")
elif count < 10:
    print("small")
else:
    print("large")

for item in items:
    print(item)

for name, value in row.items():
    print(name, value)
```

Indentation is the syntax. A missing indent is an error, not a style issue.

## Functions

```python
def refund_total(amounts, fee=0.0):
    total = 0.0
    for amount in amounts:
        total += amount
    return total - fee
```

Give the function one job. Return the result instead of printing it, so another function can use the value. Default arguments that are lists are a trap: see [Python behaviours to know cold](/02-python-git/python-behaviours/).

## Files

```python
from pathlib import Path

path = Path("data/sales.csv")
text = path.read_text(encoding="utf-8")
```

Use `pathlib` and an explicit encoding. Close files you open, or use `with open(...) as f:`. A path that works in one folder and fails in another is usually a relative path: print `Path.cwd()` before you debug the file itself.

## Reading a traceback

Read the last line first. It names the error and the reason. Then move up to the lowest line that is in your own code.

| Error | Usual meaning |
| --- | --- |
| `SyntaxError` | The file is not valid Python, often a missing colon or quote |
| `NameError` | A name was used before it was assigned, or it is misspelled |
| `TypeError` | A value has the wrong type for that operation |
| `KeyError` | A dict has no such key |
| `FileNotFoundError` | The path is wrong, or you are in the wrong folder |
| `ModuleNotFoundError` | The package is not installed in the environment this Python is using |

`ModuleNotFoundError` after you installed a package usually means the notebook or terminal is using a different Python. That is the subject of [Jupyter notebooks and kernels](/02-python-git/jupyter-kernels/).

Next: [Python behaviours to know cold](/02-python-git/python-behaviours/).
