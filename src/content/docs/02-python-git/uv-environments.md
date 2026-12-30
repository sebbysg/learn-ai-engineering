---
title: Environments with uv
description: Create a project environment with uv, and how that compares with venv and conda.
sidebar:
  order: 3
---

A project environment is a private set of packages for one project. Without it, two projects fight over one global Python, and "it works on my machine" becomes the normal failure.

Keep the project under your Linux home, not under `/mnt/c`. See [Your developer environment](/01-environment/).

## A new project with uv

Install uv using the [official instructions](https://docs.astral.sh/uv/getting-started/installation/), then check it:

```bash
uv --version
```

In the project folder:

```bash
uv init
uv add pandas jupyter
uv run python -c "import pandas; print(pandas.__version__)"
```

- `uv init` creates `pyproject.toml`.
- `uv add` records the dependency and installs it into `.venv`.
- `uv run` runs a command inside that environment.
- `uv.lock` pins the exact versions. Commit `pyproject.toml` and `uv.lock`. Do not commit `.venv`.

To recreate the environment on another machine:

```bash
uv sync
```

## venv and conda, briefly

| Tool | What it manages | When you will see it |
| --- | --- | --- |
| uv | Python itself, the virtual environment, and locked dependencies | The default for new work on this site |
| venv | A virtual environment for an existing Python | Older projects, and `python -m venv .venv` |
| conda | Environments and packages, including non-Python tools | Older course notes and some data-science installs |

A venv workflow looks like this:

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install pandas
```

`activate` changes the current shell only. A new terminal needs it again, unless you use `uv run` or point the notebook at `.venv`.

conda uses `conda create` and `conda activate`. Do not mix conda and uv in the same project unless you have a reason. Pick one and record it in the README.

## Common failures

- `uv: command not found`: the installer finished in another shell, or `~/.local/bin` is not on `PATH`. Open a new Ubuntu terminal and try again.
- A package imports in one terminal and not another: the two terminals are using different environments. Run `uv run python -c "import sys; print(sys.executable)"`.
- Installing with `pip` outside the project environment: the package lands in a Python the project does not use.

Next: [Jupyter notebooks and kernels](/02-python-git/jupyter-kernels/).
