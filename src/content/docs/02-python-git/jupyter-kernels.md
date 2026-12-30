---
title: Jupyter notebooks and kernels
description: Open a notebook, pick the project kernel, and register a uv or venv environment.
sidebar:
  order: 4
---

A notebook is a file of cells. Each cell can run Python and keep its result. The **kernel** is the Python process that runs those cells. If the kernel is the wrong Python, imports fail even though you installed the package.

## In VS Code

1. Connect VS Code to Ubuntu or to the remote workspace. See [VS Code Remote](/01-environment/vscode-remote/).
2. Install the Python and Jupyter extensions **in that connected window**.
3. Open the project folder, then open the `.ipynb` file.
4. Click the kernel picker in the top right of the notebook.
5. Choose the interpreter inside the project's `.venv`.

Run a cell with `print("ok")`. If you see `ok`, the kernel is alive. Then run `import sys; print(sys.executable)`. The path should contain the project folder and `.venv`.

## Register the environment as a kernel

VS Code can often see `.venv` without extra steps. A Jupyter server, including one on a remote workspace, sometimes needs the environment registered by name.

From the project folder, with the environment created:

```bash
uv add ipykernel
uv run python -m ipykernel install --user --name project-demo --display-name "Python (project demo)"
```

For a plain venv:

```bash
source .venv/bin/activate
python -m pip install ipykernel
python -m ipykernel install --user --name project-demo --display-name "Python (project demo)"
```

Then pick **Python (project demo)** in the kernel list. `--user` installs the kernel for your user account on that machine. A kernel registered in Ubuntu does not appear on a remote workspace, and the reverse is also true. Register it on the machine that will run the notebook.

List registered kernels:

```bash
jupyter kernelspec list
```

## On a remote workspace

The notebook runs on the workspace, not on the laptop. Install packages and register the kernel in the workspace terminal. Copying a notebook file across does not copy the environment.

If the workspace browser or VS Code cannot see the new kernel, restart the notebook server or reload the VS Code window, then open the kernel picker again.

## ModuleNotFoundError

1. Print `sys.executable` in the notebook.
2. Check that path is the project `.venv`.
3. Install the package into that environment: `uv add package-name`, or with venv, `python -m pip install package-name` after activating it.
4. Restart the kernel and run the cells from the top. A notebook can keep an old import in memory after you install something.

:::note[What tripped me up]
<span class="draft-badge">draft</span>

I installed a package in the terminal and the notebook still said it was missing. The notebook was using a different Python. The kernel picker, not the install command, decides which environment the cells see.
:::

Next: [Git as a history of snapshots](/02-python-git/git-history/).
