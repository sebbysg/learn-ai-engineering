import type { LessonQuiz, QuizQuestion } from '../components/interactive/types';
import { quizzes69 } from './quizzes-6-9';
import { quizzesRest } from './quizzes-rest';
import { quizzesSystemDesign } from './quizzes-system-design';

function choice(
	id: string,
	prompt: string,
	answer: string,
	choices: [string, string, string][],
): QuizQuestion {
	return {
		id,
		kind: 'choice',
		prompt,
		answer,
		choices: choices.map(([choiceId, text, why]) => ({ id: choiceId, text, why })),
	};
}

function fill(id: string, prompt: string, accept: string[], whyRight: string, whyWrong: string): QuizQuestion {
	return { id, kind: 'fill', prompt, accept, whyRight, whyWrong };
}

const quizzes: LessonQuiz[] = [
	{
		pageId: 'index',
		href: '/',
		title: 'Start here',
		questions: [
			choice('m0-index-1', 'What should you do before opening a self-check answer?', 'a', [
				['a', 'Write your own answer first, even a rough one', 'Producing an answer is stronger practice than recognising one.'],
				['b', 'Open the answer and copy it into notes', 'Copying skips the recall the self-check is meant to train.'],
				['c', 'Skip the self-check if the lesson felt familiar', 'Familiarity is weaker than being able to answer from memory.'],
			]),
			choice('m0-index-2', 'Where do missed quiz questions go?', 'b', [
				['a', 'They are emailed to the site owner', 'The site has no server and sends nothing.'],
				['b', 'They stay in this browser and resurface on the review page', 'Review uses localStorage on this device only.'],
				['c', 'They are deleted as soon as the lesson closes', 'A miss is stored so it can come back on a schedule.'],
			]),
			fill('m0-index-3', 'Which module should you start with if the terminal still feels shaky? Give the module number.', ['1', 'module 1'], 'Module 1 is the developer environment: terminal, paths, and moving files.', 'If the terminal is shaky, start at module 1 rather than a later modelling module.'),
		],
	},
	{
		pageId: 'interactive',
		href: '/interactive/',
		title: 'Interactive practice and review',
		questions: [
			choice('m0-int-1', 'What does an explorable widget ask you to do?', 'c', [
				['a', 'Read a fixed diagram once', 'A fixed diagram does not change when you change an input.'],
				['b', 'Submit the result to a remote grader', 'The widgets run in the browser and send nothing.'],
				['c', 'Change an input and watch the result update', 'The point is to see how one setting moves the outcome.'],
			]),
			choice('m0-int-2', 'After a correct review, what happens to that question?', 'a', [
				['a', 'Its next due date moves further out', 'A simple spaced schedule lengthens the gap after a success.'],
				['b', 'It is shown again on the next lesson automatically', 'Review lives on the review page, not inside every later lesson.'],
				['c', 'It is uploaded so another device can see it', 'The store stays in this browser unless you export it yourself.'],
			]),
			fill('m0-int-3', 'Which page lists questions that are due for review? Give the path.', ['/review/', 'review', '/review'], 'The review page is /review/. It also has reset and export.', 'Missed questions resurface on /review/, not on the glossary.'),
		],
	},
	{
		pageId: '01-environment',
		href: '/01-environment/',
		title: 'Your developer environment',
		questions: [
			choice('m1-index-1', 'Why is "the file is on my computer" often too vague?', 'b', [
				['a', 'Linux cannot store CSV files', 'Linux stores files normally. The issue is which machine holds them.'],
				['b', 'The file may be on Windows, in Ubuntu, or on a remote workspace', 'Those are different places. A path only makes sense on one of them.'],
				['c', 'VS Code deletes files that are not in Downloads', 'VS Code does not delete downloads. The risk is editing the wrong copy.'],
			]),
			fill('m1-index-2', 'In Ubuntu, where should project files usually live? Give the home shortcut.', ['~', '~/', 'home', 'linux home'], 'Keep project files in your Linux home, written ~.', 'The Windows drive under /mnt/c is the slower, more error-prone place for daily work.'),
			choice('m1-index-3', 'A remote workspace is best described as:', 'a', [
				['a', 'Another Linux machine with its own disk', 'Copying a file into laptop Ubuntu does not put it on that machine.'],
				['b', 'A second name for the Windows Downloads folder', 'Downloads is on Windows. The workspace is elsewhere.'],
				['c', 'The same folder as /mnt/c', '/mnt/c is the Windows drive seen from Ubuntu on the laptop.'],
			]),
		],
	},
	{
		pageId: '01-environment/install-wsl-ubuntu',
		href: '/01-environment/install-wsl-ubuntu/',
		title: 'Installing WSL and Ubuntu',
		questions: [
			choice('m1-wsl-1', '`wsl --list --verbose` shows only `docker-desktop`. What is missing?', 'c', [
				['a', 'Nothing. Docker Desktop is the Ubuntu workspace', 'Docker Desktop creates that environment for itself. It is not a workspace.'],
				['b', 'A Windows password reset', 'The Ubuntu account is separate from the Windows password.'],
				['c', 'A real Ubuntu install, set as the default', 'Install Ubuntu and confirm it is the default distro.'],
			]),
			fill('m1-wsl-2', 'After opening Ubuntu, which command prints the folder you are in?', ['pwd'], 'pwd prints the current folder. You want a path under /home, not /mnt/c.', 'pwd is the command that prints the current folder.'),
			choice('m1-wsl-3', 'Why does the Ubuntu password show no characters while you type?', 'a', [
				['a', 'The terminal hides the password on purpose', 'That is normal. It is not a frozen keyboard.'],
				['b', 'The install failed', 'A hidden password is expected on first launch.'],
				['c', 'You must type the Windows password instead', 'The Ubuntu account is its own account.'],
			]),
		],
	},
	{
		pageId: '01-environment/terminal-and-paths',
		href: '/01-environment/terminal-and-paths/',
		title: 'Terminal basics and paths',
		questions: [
			choice('m1-term-1', '`ls -la` fails in a window whose prompt is `PS C:\\Users\\you>`. What is the likely cause?', 'b', [
				['a', 'The file is hidden', 'A hidden file would still let ls run. The command itself failed.'],
				['b', 'You are in PowerShell, not Ubuntu', 'Linux commands belong in the Ubuntu or workspace terminal.'],
				['c', 'The disk is full', 'A full disk is not the first reading of this prompt.'],
			]),
			fill('m1-term-2', 'From Ubuntu, which path prefix is the Windows C: drive?', ['/mnt/c'], 'Ubuntu sees the Windows C: drive at /mnt/c.', 'The Windows drive is mounted at /mnt/c inside Ubuntu.'),
			choice('m1-term-3', 'A folder name contains a space. What should you do?', 'a', [
				['a', 'Quote the path', 'Quotes keep the space inside one path.'],
				['b', 'Delete the folder', 'The space is not a reason to delete it.'],
				['c', 'Use dir instead of ls', 'Quoting is the fix. Switching shells does not remove the space.'],
			]),
		],
	},
	{
		pageId: '01-environment/moving-files',
		href: '/01-environment/moving-files/',
		title: 'Moving files',
		questions: [
			choice('m1-move-1', 'A CSV is in Windows Downloads. Where should you work on it after copying?', 'c', [
				['a', 'Leave it in Downloads and open it from /mnt/c', 'Work on the copy in your Linux home, not the download.'],
				['b', 'Copy it into docker-desktop', 'That environment is not your workspace.'],
				['c', 'Copy it into a folder under your Linux home', 'Then later commands use a stable Linux path.'],
			]),
			fill('m1-move-2', 'Which command, run in an Ubuntu folder, opens that folder in File Explorer?', ['explorer.exe .', 'explorer.exe.'], 'explorer.exe . opens the current Linux folder in File Explorer.', 'The command is explorer.exe . from the Ubuntu terminal.'),
			choice('m1-move-3', 'You copied a file into laptop Ubuntu. Why might the remote workspace still not see it?', 'b', [
				['a', 'Ubuntu cannot store CSV files', 'Ubuntu stored the file. The workspace is a different machine.'],
				['b', 'The workspace has its own disk', 'You still need an upload, scp, or Git to move it there.'],
				['c', 'pwd deletes remote files', 'pwd only prints the current folder.'],
			]),
		],
	},
	{
		pageId: '01-environment/vscode-remote',
		href: '/01-environment/vscode-remote/',
		title: 'VS Code Remote',
		questions: [
			choice('m1-code-1', 'What tells you where a VS Code window is actually working?', 'a', [
				['a', 'The label in the bottom-left corner', 'That label says WSL, SSH, or the local machine.'],
				['b', 'The colour of the window border only', 'The written label is the reliable check.'],
				['c', 'Whether the font is monospace', 'The font does not say which machine holds the files.'],
			]),
			fill('m1-code-2', 'From a project folder in Ubuntu, which command opens that folder in VS Code?', ['code .', 'code.'], 'code . opens the current folder in VS Code.', 'The command is code . after you are in the project folder.'),
			choice('m1-code-3', 'Why install the Python extension again after connecting to WSL?', 'c', [
				['a', 'Windows extensions automatically run inside Ubuntu', 'Extensions install separately for each side.'],
				['b', 'The extension store requires a second purchase', 'The issue is where the extension is installed, not payment.'],
				['c', 'A Windows-only install will not run the Ubuntu project', 'Install it in the connected WSL window.'],
			]),
		],
	},
	{
		pageId: '01-environment/ssh-keys',
		href: '/01-environment/ssh-keys/',
		title: 'SSH keys',
		questions: [
			choice('m1-ssh-1', 'Which half of the key pair may be added to a Git host?', 'b', [
				['a', 'The private key', 'The private key stays on the machine and is never pasted into a host form.'],
				['b', 'The public key', 'The public key is the half you add to GitHub or GitLab.'],
				['c', 'Both halves, in the same text box', 'Only the public key belongs on the host.'],
			]),
			fill('m1-ssh-2', 'Which file do you print to copy an Ed25519 public key? Give the path.', ['~/.ssh/id_ed25519.pub', '.ssh/id_ed25519.pub'], 'The public key is ~/.ssh/id_ed25519.pub.', 'Print the .pub file. The file without .pub is the private key.'),
			choice('m1-ssh-3', '`git status` succeeds, but `git pull` says Permission denied (publickey). What does that mean?', 'a', [
				['a', 'status never contacted the server, so it did not test access', 'Use git fetch, git pull, or ssh -T to test the key.'],
				['b', 'The repository has no commits', 'Permission denied is an access failure, not an empty history.'],
				['c', 'The public key must be deleted', 'The usual fix is to check the machine, the matching public key, and the SSH remote URL.'],
			]),
		],
	},
	{
		pageId: '01-environment/self-check',
		href: '/01-environment/self-check/',
		title: 'Self-check: developer environment',
		questions: [
			choice('m1-sc-1', 'You need the Ubuntu path of a Windows download. Which username belongs in the path?', 'b', [
				['a', 'The Ubuntu username only', 'The Downloads folder uses the Windows username.'],
				['b', 'The Windows username', 'The path is /mnt/c/Users/<windows-user>/Downloads/.'],
				['c', 'The Git host username', 'The Git host name is unrelated to the Windows folder.'],
			]),
			fill('m1-sc-2', 'Which command lists WSL distros with their version?', ['wsl --list --verbose', 'wsl -l -v'], 'wsl --list --verbose shows the distro and whether it is version 2.', 'Use wsl --list --verbose from PowerShell.'),
			choice('m1-sc-3', 'A key created in laptop Ubuntu is missing on the workspace. Why?', 'c', [
				['a', 'SSH keys sync automatically between machines', 'They do not. Each machine that connects needs its own setup.'],
				['b', 'Ubuntu deletes keys after a reboot', 'A reboot does not remove a saved key.'],
				['c', 'The workspace is another machine with its own ~/.ssh', 'Create or provide the key in the environment that will run git.'],
			]),
		],
	},
	{
		pageId: '02-python-git',
		href: '/02-python-git/',
		title: 'Python, environments and Git',
		questions: [
			choice('m2-index-1', 'What does this module treat as daily tools?', 'a', [
				['a', 'Enough Python to read a script, a project environment, notebooks, and a branch workflow', 'Those are the tools later lessons assume.'],
				['b', 'Only neural-network training', 'Training comes later. This module is the tooling floor.'],
				['c', 'Only writing prompts', 'Prompting is a later module.'],
			]),
			fill('m2-index-2', 'Unfinished work should stay off which branch?', ['main'], 'Do the new work on a branch, not on main.', 'The shared branch to keep stable is main.'),
			choice('m2-index-3', 'If Ubuntu is not set up yet, where should you go first?', 'b', [
				['a', 'Module 5', 'The environment module comes first when the machine is not ready.'],
				['b', 'Module 1', 'Module 1 sets up the developer environment.'],
				['c', 'The formulas page', 'Formulas do not install Ubuntu.'],
			]),
		],
	},
	{
		pageId: '02-python-git/python-essentials',
		href: '/02-python-git/python-essentials/',
		title: 'Python essentials for AI work',
		questions: [
			choice('m2-py-1', 'How should you check that a value was not provided?', 'c', [
				['a', 'if not value', '0 and empty text are also treated as false.'],
				['b', 'if value == False', 'That misses None and confuses other values.'],
				['c', 'if value is None', 'None means not provided. Test that directly.'],
			]),
			fill('m2-py-2', 'Which error usually means a dict has no such key?', ['KeyError', 'keyerror'], 'KeyError means the dict has no such key.', 'A missing dict key raises KeyError.'),
			choice('m2-py-3', 'Why return a result from a function instead of only printing it?', 'a', [
				['a', 'Another function can use the value', 'A printed value is gone unless something captures it.'],
				['b', 'Python forbids print inside functions', 'print is allowed. It is just a weaker result.'],
				['c', 'Return deletes the inputs', 'Return gives back a value. It does not delete the inputs.'],
			]),
		],
	},
	{
		pageId: '02-python-git/python-behaviours',
		href: '/02-python-git/python-behaviours/',
		title: 'Python behaviours to know cold',
		questions: [
			choice('m2-beh-1', 'Why can a default argument `items=[]` grow across calls?', 'b', [
				['a', 'Python copies the list on every call', 'The default list is created once, when the function is defined.'],
				['b', 'The default list is created once and reused', 'Use None and make a new list inside the function.'],
				['c', 'Lists cannot be function arguments', 'Lists can be arguments. The trap is the mutable default.'],
			]),
			fill('m2-beh-2', 'What does `round(2.5)` return in Python?', ['2'], 'Halves round to the nearest even number, so 2.5 becomes 2.', 'Python rounds halves to even, so the result is 2.'),
			choice('m2-beh-3', '`s = nums.sort()`. What is `s`?', 'a', [
				['a', 'None, because sort works in place', 'Use sorted() when you want a new list back.'],
				['b', 'The sorted list', 'sort returns None. The list itself was reordered.'],
				['c', 'The original unsorted list', 'The original list was changed, and s is None.'],
			]),
		],
	},
	{
		pageId: '02-python-git/uv-environments',
		href: '/02-python-git/uv-environments/',
		title: 'Environments with uv',
		questions: [
			choice('m2-uv-1', 'Which files should you commit for a uv project?', 'c', [
				['a', '.venv only', '.venv is a local install folder. Do not commit it.'],
				['b', 'Neither pyproject.toml nor uv.lock', 'Those two files are what another machine needs.'],
				['c', 'pyproject.toml and uv.lock', 'The lock file pins versions. .venv stays out of Git.'],
			]),
			fill('m2-uv-2', 'Which command recreates the environment from the lock file?', ['uv sync'], 'uv sync installs the locked environment.', 'The recreate command is uv sync.'),
			choice('m2-uv-3', 'A package imports in one terminal and not another. What should you check?', 'a', [
				['a', 'Whether the two terminals are using different environments', 'Print the Python executable each one is using.'],
				['b', 'Whether the CSV has a header', 'This failure is about the Python environment, not the table.'],
				['c', 'Whether Git has a remote', 'A missing import is not a Git remote problem.'],
			]),
		],
	},
	{
		pageId: '02-python-git/jupyter-kernels',
		href: '/02-python-git/jupyter-kernels/',
		title: 'Jupyter notebooks and kernels',
		questions: [
			choice('m2-nb-1', 'What is a notebook kernel?', 'b', [
				['a', 'The Markdown title of the notebook', 'The kernel is the Python process that runs the cells.'],
				['b', 'The Python process that runs the cells', 'If that process is the wrong Python, imports fail.'],
				['c', 'The Git branch of the project', 'Git is separate from the kernel.'],
			]),
			fill('m2-nb-2', 'Which expression prints the Python path the notebook is using?', ['import sys; print(sys.executable)', 'sys.executable'], 'sys.executable shows which Python the kernel is running.', 'Print sys.executable and check that the path contains the project .venv.'),
			choice('m2-nb-3', 'You registered a kernel in laptop Ubuntu. Why might the workspace notebook not list it?', 'a', [
				['a', 'The kernel list belongs to the machine that runs the notebook', 'Register the environment again on the workspace.'],
				['b', 'Notebooks cannot use named kernels', 'Named kernels are exactly what the picker shows.'],
				['c', 'uv deletes kernels at midnight', 'The kernel is missing because it was registered on another machine.'],
			]),
		],
	},
	{
		pageId: '02-python-git/git-history',
		href: '/02-python-git/git-history/',
		title: 'Git as a history of snapshots',
		questions: [
			choice('m2-git-1', 'What is a Git branch?', 'c', [
				['a', 'A full copy of the project folder', 'A branch is a movable label that points at one commit.'],
				['b', 'The same thing as the working tree', 'The working tree is the files on disk.'],
				['c', 'A label that points at one commit', 'Creating a branch does not copy every file.'],
			]),
			fill('m2-git-2', 'Which command shows changes that are staged for the next commit?', ['git diff --staged', 'git diff --cached'], 'git diff --staged shows what the next commit will contain.', 'Staged changes are shown by git diff --staged.'),
			choice('m2-git-3', 'A bad commit is already on main and teammates have pulled it. How should you undo it?', 'b', [
				['a', 'Reset main and force-push', 'That rewrites history other people already have.'],
				['b', 'Add a revert commit', 'Revert undoes the change without moving commits others already pulled.'],
				['c', 'Delete the remote repository', 'That destroys shared history instead of undoing one change.'],
			]),
		],
	},
	{
		pageId: '02-python-git/git-workflow',
		href: '/02-python-git/git-workflow/',
		title: 'Branch and merge-request workflow',
		questions: [
			choice('m2-wf-1', 'Where should a new change be committed?', 'a', [
				['a', 'On a branch created from an updated main', 'The branch keeps unfinished work off the shared line.'],
				['b', 'Directly on main, so review is faster', 'Review happens on the branch. main stays usable.'],
				['c', 'Only in the working tree, never in a commit', 'A review request needs commits that were pushed.'],
			]),
			fill('m2-wf-2', 'Which command creates and switches to a new branch named fix-sales-path?', ['git switch -c fix-sales-path'], 'git switch -c fix-sales-path creates the branch and moves onto it.', 'The command is git switch -c fix-sales-path.'),
			choice('m2-wf-3', 'After resolving a conflict, what should you do before treating the merge as done?', 'c', [
				['a', 'Leave the conflict markers in the file', 'Markers must be removed, and the file must contain the combined result.'],
				['b', 'Force-push main', 'The fix belongs on the branch, followed by the checks.'],
				['c', 'Stage the file, commit, and rerun the checks', 'A resolution can break a test that neither branch broke alone.'],
			]),
		],
	},
	{
		pageId: '02-python-git/self-check',
		href: '/02-python-git/self-check/',
		title: 'Self-check: Python, environments and Git',
		questions: [
			choice('m2-sc-1', '`uv add pandas` succeeded, but the notebook cannot import pandas. What do you check first?', 'b', [
				['a', 'Whether the CSV uses commas', 'The import failure is about which Python the notebook is using.'],
				['b', 'Which Python the notebook kernel is running', 'Print sys.executable and compare it with the project .venv.'],
				['c', 'Whether main has a merge conflict', 'A kernel mismatch is not a Git conflict.'],
			]),
			fill('m2-sc-2', 'Which folder should stay out of Git: `.venv` or `uv.lock`?', ['.venv', 'venv'], '.venv is local and rebuildable. uv.lock should be committed.', 'Leave .venv out of Git.'),
			choice('m2-sc-3', 'Why is `if not value:` a poor test for a missing count?', 'a', [
				['a', 'A real count of 0 is treated as missing', 'Use is None when you mean not provided.'],
				['b', 'Python cannot compare numbers', 'The problem is truthiness, not comparison.'],
				['c', 'Counts must be stored as text', 'The count can be a number. The test is what is wrong.'],
			]),
		],
	},
	{
		pageId: '03-software-engineering',
		href: '/03-software-engineering/',
		title: 'Software engineering for AI',
		questions: [
			choice('m3-index-1', 'Why does software engineering sit under later AI topics?', 'c', [
				['a', 'Models do not need to be programs', 'A pipeline, an evaluation script, and an agent are all programs.'],
				['b', 'Only the user interface needs design', 'Rules, tests, and responsibility apply to the whole program.'],
				['c', 'The same questions return: where a rule lives, how you know a change worked, and who is responsible', 'Those questions do not go away when a model is added.'],
			]),
			fill('m3-index-2', 'Which later module applies these habits to containers and serving?', ['12', 'module 12', 'mlops'], 'MLOps, model hosting and deployment is module 12.', 'Deployment habits continue in module 12.'),
			choice('m3-index-3', 'Git itself is taught in which module?', 'a', [
				['a', 'Module 2', 'Module 2 covers Git history and the branch workflow.'],
				['b', 'Module 8', 'Module 8 is retrieval.'],
				['c', 'Module 0 only', 'Start here points onward. Git is in module 2.'],
			]),
		],
	},
	{
		pageId: '03-software-engineering/how-to-use',
		href: '/03-software-engineering/how-to-use/',
		title: 'How to use these lessons',
		questions: [
			choice('m3-use-1', 'Which is stronger evidence of learning?', 'b', [
				['a', 'Recognising the right sentence when you see it', 'Recognition is weaker than producing the answer.'],
				['b', 'Producing the answer, explaining it, and using it in a new case', 'The ladder runs from recall to transfer.'],
				['c', 'Highlighting the lesson', 'Highlighting does not show that you can use the idea.'],
			]),
			fill('m3-use-2', 'On the learning ladder, what do you do at the recall rung? Answer in a few words: state the idea in one ...', ['sentence', 'one sentence'], 'Recall means you can state the idea in one sentence.', 'The recall rung is stating the idea in one sentence.'),
			choice('m3-use-3', 'When should you open a model answer for a build exercise?', 'a', [
				['a', 'After you have written your own attempt', 'Write first, even if the attempt is rough.'],
				['b', 'Before reading the exercise', 'Opening first turns the exercise into copying.'],
				['c', 'Only if a teammate asks', 'The model answer is for checking your own attempt.'],
			]),
		],
	},
	{
		pageId: '03-software-engineering/design-for-change',
		href: '/03-software-engineering/design-for-change/',
		title: 'Design for change',
		questions: [
			choice('m3-des-1', 'What is the measuring stick for a design on this page?', 'c', [
				['a', 'The number of classes', 'More classes is not the goal.'],
				['b', 'How long the file names are', 'Names matter, but the cost that counts is the next change.'],
				['c', 'How many places you must edit for the next likely change', 'Edit count is the design review.'],
			]),
			fill('m3-des-2', 'Finish the cohesion sentence: This part is responsible for ... Avoid which word?', ['and'], 'If you need "and", the part may have more than one responsibility.', 'The cohesion check avoids the word and.'),
			choice('m3-des-3', 'Why pass `today` into an overdue check instead of reading the clock inside?', 'b', [
				['a', 'Python cannot read the clock', 'The clock can be read. The issue is a hidden dependency.'],
				['b', 'The function then states everything it needs, and a test can fix the day', 'Lower coupling is the cause. Easier testing is the symptom.'],
				['c', 'Dates cannot be compared otherwise', 'Dates can be compared either way. The design point is the hidden clock.'],
			]),
		],
	},
	{
		pageId: '03-software-engineering/debugging',
		href: '/03-software-engineering/debugging/',
		title: 'Debugging as evidence',
		questions: [
			choice('m3-dbg-1', 'What is the first step in the evidence loop?', 'a', [
				['a', 'Reproduce the failure with the exact command, input, and result', 'If you cannot reproduce it, you cannot know it is fixed.'],
				['b', 'Rewrite the module from scratch', 'A rewrite before evidence often hides the cause.'],
				['c', 'Catch every exception and ignore it', 'That removes the symptom and loses the evidence.'],
			]),
			fill('m3-dbg-2', 'A bare `except: pass` is a defect because lost rows leave no ...', ['trace', 'record', 'log'], 'Failures should stay visible. A bare except hides them.', 'The problem is that the loss leaves no trace.'),
			choice('m3-dbg-3', 'Tests pass locally and fail in CI with a missing config file. What is a strong first question?', 'c', [
				['a', 'Which print statement should be added to production forever', 'A lasting log can help later. First ask what exists only locally.'],
				['b', 'Whether the learning rate is too high', 'This failure is a missing file, not a training setting.'],
				['c', 'What exists only on the local machine', 'An uncommitted file is a common cause of this exact failure.'],
			]),
		],
	},
	{
		pageId: '03-software-engineering/testing',
		href: '/03-software-engineering/testing/',
		title: 'Testing and continuous integration',
		questions: [
			choice('m3-test-1', 'What is a test, on this page?', 'b', [
				['a', 'A count of lines in the repository', 'The value is the risk covered, not the size of the suite.'],
				['b', 'An executable claim about an observable result', 'Arrange, act, assert.'],
				['c', 'A comment that says the code looks right', 'A comment does not run.'],
			]),
			fill('m3-test-2', 'What does coverage show: code that never ..., or that the code was checked?', ['ran', 'executed'], 'Coverage shows code that never ran. It cannot show that the code was checked.', 'Coverage is about execution, not about assertions.'),
			choice('m3-test-3', 'Why break a behaviour on purpose before trusting a new test?', 'a', [
				['a', 'To see the test fail for the right reason', 'A test you have never seen go red might never be able to.'],
				['b', 'To raise coverage to 100%', 'The point is evidence about the test, not a coverage target.'],
				['c', 'To skip continuous integration', 'CI should still run the checks.'],
			]),
		],
	},
	{
		pageId: '03-software-engineering/requirements-review',
		href: '/03-software-engineering/requirements-review/',
		title: 'Requirements, teamwork and review',
		questions: [
			choice('m3-req-1', 'Which sentence is a requirement rather than early design?', 'c', [
				['a', 'Create a MarkCommand class', 'That names a structure before the outcome is agreed.'],
				['b', 'Use a dictionary for tasks', 'That is an implementation choice.'],
				['c', 'A person can mark task 2 done and see it when listing', 'A requirement states an outcome a person can observe.'],
			]),
			fill('m3-req-2', 'What makes a user story testable: the slogan, or the acceptance ...?', ['examples', 'example'], 'Acceptance examples are what make the story testable.', 'The acceptance examples are the testable part.'),
			choice('m3-req-3', 'What is a vertical slice?', 'a', [
				['a', 'One small improvement through input, rule, storage, and output', 'It can be shown to a user before every layer is finished.'],
				['b', 'All data models, built before any output', 'That delays the first evidence until the end.'],
				['c', 'A merge request with no description', 'A review packet needs why, what, evidence, and risks.'],
			]),
		],
	},
	{
		pageId: '03-software-engineering/coding-agents',
		href: '/03-software-engineering/coding-agents/',
		title: 'Working with coding agents',
		questions: [
			choice('m3-ag-1', 'What does an agent not take over?', 'b', [
				['a', 'Typing every character', 'An agent can perform some actions.'],
				['b', 'Responsibility for the requirement, the trade-offs, and the evidence', 'Authorship means owning those decisions.'],
				['c', 'Opening files', 'The lasting duty is responsibility, not the keystrokes.'],
			]),
			fill('m3-ag-2', 'Name one of the five parts of a good request: outcome, examples, constraints, evidence, or ...', ['boundary', 'boundaries'], 'The boundary says what not to touch.', 'The fifth part is the boundary.'),
			choice('m3-ag-3', 'The agent says all checks passed. What is still missing?', 'a', [
				['a', 'Your own run of the checks in a clean working tree', 'The agent summary is not independent evidence.'],
				['b', 'A larger diff', 'A bigger diff is not evidence.'],
				['c', 'Permission to paste secrets into the tool', 'Secrets stay out of an unapproved tool.'],
			]),
		],
	},
	{
		pageId: '03-software-engineering/capstone',
		href: '/03-software-engineering/capstone/',
		title: 'Capstone and checklist',
		questions: [
			choice('m3-cap-1', 'How should the expense tracker be built?', 'c', [
				['a', 'All storage first, with no command that a person can run', 'Each slice should go through the layers and be showable.'],
				['b', 'One giant commit at the end', 'The capstone asks for one commit per change.'],
				['c', 'In vertical slices, each with examples, tests, and a review packet', 'That is the build order on the page.'],
			]),
			fill('m3-cap-2', 'Slice 1 includes which two commands?', ['add and list', 'add, list', 'add list'], 'Slice 1 is add and list.', 'The first slice is add and list.'),
			choice('m3-cap-3', 'When have you got the topic?', 'b', [
				['a', 'When the agent says the code is clean', 'You need to explain the module boundaries yourself.'],
				['b', 'When you can explain why each boundary is where it is, and a stranger can add a slice by editing one module and one test file', 'That is the finish line on the page.'],
				['c', 'When coverage is 100%', 'Coverage is not the capstone test.'],
			]),
		],
	},
	{
		pageId: '03-software-engineering/self-check',
		href: '/03-software-engineering/self-check/',
		title: 'Self-check: software engineering for AI',
		questions: [
			choice('m3-sc-1', 'A due-date rule is copied into three files and a grace period is added to only two. What is the design problem?', 'a', [
				['a', 'The rule has no single home', 'Put the rule in one place so the next change is one edit.'],
				['b', 'The files are too short', 'Length is not the issue. The copied rule is.'],
				['c', 'Git cannot store three files', 'Git can store them. The design lets them disagree.'],
			]),
			fill('m3-sc-2', 'Should a refactor commit also change behaviour? Answer yes or no.', ['no'], 'Keep structure changes and behaviour changes in separate commits.', 'A refactor commit should not also change behaviour.'),
			choice('m3-sc-3', 'A test has never been seen to fail. What should you do?', 'c', [
				['a', 'Trust it because it is green', 'Green does not prove the test can fail.'],
				['b', 'Delete the test', 'First check that it can fail for the right reason.'],
				['c', 'Break the behaviour on purpose and confirm the test fails', 'That is evidence about the test itself.'],
			]),
		],
	},
	{
		pageId: '04-data-ml',
		href: '/04-data-ml/',
		title: 'Data wrangling and classical ML',
		questions: [
			choice('m4-index-1', 'What is most early AI work on this path?', 'b', [
				['a', 'Training a large language model from scratch', 'The early work is a table and a model whose score you can believe.'],
				['b', 'A table: rows, columns, and one column to predict', 'Start there before a neural network.'],
				['c', 'Deploying a public website', 'Deployment comes later.'],
			]),
			fill('m4-index-2', 'What should you start with, and only leave when a fair comparison says to? Answer: start ...', ['simple'], 'Start simple, split honestly, and add complexity only when it helps.', 'The habit is to start simple.'),
			choice('m4-index-3', 'Why can a random split leak a time series?', 'a', [
				['a', 'The model can see later rows while being scored on earlier ones', 'Dated rows should be split by time.'],
				['b', 'Random splits delete the target column', 'The leak is about order, not deletion.'],
				['c', 'Tables cannot be split', 'Tables can be split. The method has to match the data.'],
			]),
		],
	},
	{
		pageId: '04-data-ml/pandas-and-eda',
		href: '/04-data-ml/pandas-and-eda/',
		title: 'Load a table and look at it',
		questions: [
			choice('m4-eda-1', 'What is the goal of exploratory data analysis here?', 'c', [
				['a', 'A chart for a slide', 'The goal is to notice problems before they become a mysterious score.'],
				['b', 'To fit the final model immediately', 'Look first. Model after the table is understood.'],
				['c', 'To notice problems that would otherwise show up later as a strange score', 'Shape, types, missing values, and leakage are part of that look.'],
			]),
			fill('m4-eda-2', 'Which pandas result gives (rows, columns)?', ['shape', 'df.shape'], 'shape is (rows, columns).', 'Use shape for the row and column counts.'),
			choice('m4-eda-3', 'Why is `refund_issued` a poor feature for predicting whether a sale will be refunded?', 'a', [
				['a', 'It already contains the answer', 'A feature known only after the outcome is leakage.'],
				['b', 'Pandas cannot read boolean columns', 'The problem is leakage, not the column type.'],
				['c', 'Refunds are always missing', 'The column may be complete and still leak.'],
			]),
		],
	},
	{
		pageId: '04-data-ml/cleaning-and-features',
		href: '/04-data-ml/cleaning-and-features/',
		title: 'Cleaning and features',
		questions: [
			choice('m4-clean-1', 'You fill missing ages with the median of the whole table, then split. What leaked?', 'b', [
				['a', 'Nothing, because the median is robust', 'The test rows still influenced the fill value.'],
				['b', 'The test rows influenced a training feature', 'Fit the median on training rows only.'],
				['c', 'The column names', 'The leak is the fill value, not the names.'],
			]),
			fill('m4-clean-2', 'Which scaler step learns the mean and spread: fit or transform?', ['fit'], 'fit learns. transform applies what was learned.', 'fit is the step that learns from the training rows.'),
			choice('m4-clean-3', 'When is ordinal encoding appropriate?', 'c', [
				['a', 'For any text column', 'Unordered labels should not be given a fake order.'],
				['b', 'Only for the target', 'Ordinal encoding is for ordered features such as small, medium, large.'],
				['c', 'When the order is real', 'Use it only when the order means something.'],
			]),
		],
	},
	{
		pageId: '04-data-ml/models',
		href: '/04-data-ml/models/',
		title: 'Regression, classification and the main algorithms',
		questions: [
			choice('m4-mod-1', 'Logistic regression is used here as:', 'a', [
				['a', 'A classifier, despite the name', 'The sigmoid turns a score into a probability.'],
				['b', 'A clustering method', 'Clustering is unsupervised. Logistic regression uses labels.'],
				['c', 'A way to fill missing values', 'It predicts a class. It does not fill gaps.'],
			]),
			fill('m4-mod-2', 'What Gini value does a pure node have?', ['0', '0.0'], 'A pure node has Gini 0.', 'A pure node has Gini 0.'),
			choice('m4-mod-3', 'Training score is strong and validation score is clearly worse. What is the first name for that?', 'b', [
				['a', 'Underfitting', 'Underfitting is poor on both training and validation.'],
				['b', 'Overfitting', 'The model fits the training rows and does not carry that fit to unseen rows.'],
				['c', 'A missing baseline only', 'A baseline is still useful, but this gap is overfitting.'],
			]),
		],
	},
	{
		pageId: '04-data-ml/metrics-tuning-pipelines',
		href: '/04-data-ml/metrics-tuning-pipelines/',
		title: 'Metrics, imbalance, tuning and pipelines',
		questions: [
			choice('m4-met-1', 'Fraud is rare and a model scores 99% accuracy. Why is that weak?', 'c', [
				['a', 'Accuracy cannot be computed on tables', 'Accuracy can be computed. It is the wrong lead metric here.'],
				['b', 'Rare classes must be deleted', 'Keep the real balance in validation and test data.'],
				['c', 'Always predicting the common class can also look accurate and find no fraud', 'Look at recall, precision, and the confusion matrix.'],
			]),
			fill('m4-met-2', 'Of the cases you flagged, how many were right? Name the metric.', ['precision'], 'Precision is about the cases you flagged.', 'That metric is precision.'),
			choice('m4-met-3', 'Where should resampling happen?', 'a', [
				['a', 'On training data only', 'Validation and test sets must keep the real class balance.'],
				['b', 'On the test set, so the score looks balanced', 'That score describes a world that does not exist.'],
				['c', 'On every split, including the final test set', 'The test set stays untouched until the end.'],
			]),
		],
	},
	{
		pageId: '04-data-ml/self-check',
		href: '/04-data-ml/self-check/',
		title: 'Self-check: data and classical ML',
		questions: [
			choice('m4-sc-1', 'A price column loads as text. What do you check first?', 'b', [
				['a', 'Whether the model is a neural network', 'First look at the raw values: symbols, separators, or a stray header.'],
				['b', 'A few raw values in that column', 'Currency symbols or separators often cause the text type.'],
				['c', 'The Git branch name', 'The branch does not change the CSV type.'],
			]),
			fill('m4-sc-2', 'Training R² is 0.97 and validation R² is 0.55. Name the first diagnosis.', ['overfitting', 'overfit'], 'That gap is overfitting.', 'The first diagnosis is overfitting.'),
			choice('m4-sc-3', 'Why put the pipeline inside cross-validation?', 'a', [
				['a', 'Each fold must fit its own scaler and encoder on that fold\'s training rows', 'Fitting once on all rows makes validation scores optimistic.'],
				['b', 'Cross-validation cannot run on raw numbers', 'The issue is leakage from preprocessing, not a software limit.'],
				['c', 'Pipelines replace the need for a test set', 'The test set is still scored once at the end.'],
			]),
		],
	},
	{
		pageId: '05-neural-nets',
		href: '/05-neural-nets/',
		title: 'Neural networks, vision and time series',
		questions: [
			choice('m5-index-1', 'What is training, in one line?', 'c', [
				['a', 'Copying the test set into the weights', 'The test set is for one final estimate.'],
				['b', 'Choosing a chart colour', 'Training searches for weights that make a loss small.'],
				['c', 'A search for weights that make a loss small', 'The same loop trains a small image classifier and, later, a language model.'],
			]),
			fill('m5-index-2', 'For a forecast, should you measure on later dates or on a shuffled future?', ['later dates', 'later', 'unseen later dates'], 'Measure on later dates, never a shuffled future.', 'Use later dates.'),
			choice('m5-index-3', 'When is a network a better starting point than a table of hand-made features?', 'a', [
				['a', 'When the input has structure a flat table would throw away, such as pixels', 'Images are the example on this page.'],
				['b', 'For every tabular problem', 'Tabular problems usually still start in module 4.'],
				['c', 'Only after deployment', 'The choice happens before training, based on the input.'],
			]),
		],
	},
	{
		pageId: '05-neural-nets/training-loop',
		href: '/05-neural-nets/training-loop/',
		title: 'How a network learns',
		questions: [
			choice('m5-loop-1', 'What does backpropagation do?', 'b', [
				['a', 'It changes the weights by itself', 'Backprop computes gradients. The optimiser step changes the weights.'],
				['b', 'It computes gradients efficiently, from the loss backwards', 'It reuses intermediate results. It does not itself update weights.'],
				['c', 'It shuffles the test set', 'The test set stays out of the training step.'],
			]),
			fill('m5-loop-2', 'In the usual PyTorch loop, which call clears stored gradients?', ['optimizer.zero_grad()', 'zero_grad', 'optimizer.zero_grad'], 'optimizer.zero_grad() clears gradients so they do not pile up.', 'Clear gradients with optimizer.zero_grad().'),
			choice('m5-loop-3', 'Training loss keeps falling while validation loss rises. What is the likely cause?', 'c', [
				['a', 'The learning rate is the only possible cause', 'A widening gap after the training loss is falling is overfitting.'],
				['b', 'The labels were stored as text', 'The curve pattern points to overfitting.'],
				['c', 'Overfitting', 'Early stopping, more data, regularisation, or a smaller model are the usual responses.'],
			]),
		],
	},
	{
		pageId: '05-neural-nets/vision',
		href: '/05-neural-nets/vision/',
		title: 'Images and convolutional networks',
		questions: [
			choice('m5-vis-1', 'Why does a convolution use fewer weights than a linear layer that reads every pixel?', 'a', [
				['a', 'The same small filter is reused at every position', 'The parameter count depends on the filter and channels, not on image width and height.'],
				['b', 'Convolutions ignore the image', 'They read the image. They share weights across positions.'],
				['c', 'Images have no pixels', 'Images are tensors of pixels.'],
			]),
			fill('m5-vis-2', 'A batch of 64 greyscale 28×28 images has which PyTorch shape? Write it like (64, 1, 28, 28).', ['(64, 1, 28, 28)', '64, 1, 28, 28'], 'PyTorch image batches are (batch, channels, height, width).', 'The shape is (64, 1, 28, 28).'),
			choice('m5-vis-3', 'What does max pooling keep?', 'b', [
				['a', 'The exact position of every pixel', 'Pooling drops exact position and keeps whether a pattern was nearby.'],
				['b', 'Whether a pattern was nearby, while shrinking height and width', 'That helps classification and has no learned parameters.'],
				['c', 'A learned weight for every block', 'Max pooling has no learned parameters.'],
			]),
		],
	},
	{
		pageId: '05-neural-nets/time-series',
		href: '/05-neural-nets/time-series/',
		title: 'Time series and forecasting without leakage',
		questions: [
			choice('m5-ts-1', 'Which fill is safe for a forecasting feature?', 'c', [
				['a', 'Back-fill', 'Back-fill uses the next known value, which is the future.'],
				['b', 'Interpolation', 'Interpolation uses values after the gap.'],
				['c', 'Forward-fill', 'Forward-fill uses only the last known value.'],
			]),
			fill('m5-ts-2', 'What validation method trains on the past and tests on the next block?', ['walk-forward', 'walk forward', 'walk-forward validation'], 'Walk-forward validation respects time order.', 'The method is walk-forward validation.'),
			choice('m5-ts-3', 'Why is a centred rolling window a leak?', 'a', [
				['a', 'It averages future days into the row', 'A training feature may use only information available at prediction time.'],
				['b', 'It uses too few past days', 'The problem is the future days, not the window length alone.'],
				['c', 'Rolling windows cannot be computed in Python', 'They can. The centred version uses the future.'],
			]),
		],
	},
	{
		pageId: '05-neural-nets/self-check',
		href: '/05-neural-nets/self-check/',
		title: 'Self-check: networks, vision and time series',
		questions: [
			choice('m5-sc-1', 'Why call `optimizer.zero_grad()` before `loss.backward()`?', 'b', [
				['a', 'backward deletes the model otherwise', 'The issue is stored gradients, not a deleted model.'],
				['b', 'PyTorch adds new gradients to whatever is already stored', 'Skipping the clear makes the step use piled-up totals.'],
				['c', 'zero_grad loads the dataset', 'It clears gradients. It does not load data.'],
			]),
			fill('m5-sc-2', 'You forecast tomorrow. Which fill is safe: forward-fill, back-fill, or interpolation?', ['forward-fill', 'forward fill', 'forward'], 'Forward-fill uses only the past.', 'Use forward-fill.'),
			choice('m5-sc-3', 'A daily model beats a seasonal baseline on a random split. What is wrong?', 'a', [
				['a', 'The random split lets training rows sit after some test rows', 'Split by time and score the baseline on the same later period.'],
				['b', 'Seasonal baselines are not allowed', 'A fancier model must beat the baseline on a fair split.'],
				['c', 'Daily data cannot be modelled', 'The comparison is unfair because of the split.'],
			]),
		],
	},
];

const byId = new Map([...quizzes, ...quizzes69, ...quizzesRest, ...quizzesSystemDesign].map((quiz) => [quiz.pageId, quiz]));

export function quizForPage(pageId: string): LessonQuiz | undefined {
	return byId.get(pageId);
}

export function allQuizzes(): LessonQuiz[] {
	return [...quizzes, ...quizzes69, ...quizzesRest, ...quizzesSystemDesign];
}
