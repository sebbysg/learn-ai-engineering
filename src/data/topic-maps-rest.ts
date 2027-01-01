import type { MapNode } from '../components/interactive/topic-map';

export const envMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'Install WSL and Ubuntu', href: '/01-environment/install-wsl-ubuntu/' },
			{ label: 'Terminals and paths', href: '/01-environment/terminal-and-paths/' },
			{ label: 'Move files between Windows, Ubuntu, and a workspace', href: '/01-environment/moving-files/' },
			{ label: 'VS Code Remote and SSH keys', href: '/01-environment/vscode-remote/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{ label: 'Why project files belong in the Linux home', href: '/01-environment/terminal-and-paths/' },
			{ label: 'SSH keys stay on the machine that connects', href: '/01-environment/ssh-keys/' },
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Check which machine a command ran on', href: '/01-environment/moving-files/' },
			{ label: 'Do not commit a private key', href: '/01-environment/ssh-keys/' },
		],
	},
	{
		label: 'Out in the world',
		children: [
			{ label: 'WSL install docs', href: 'https://learn.microsoft.com/en-us/windows/wsl/install', note: 'Microsoft’s current install notes.' },
			{ label: 'VS Code remote development', href: 'https://code.visualstudio.com/docs/remote/remote-overview', note: 'WSL and SSH from the editor.' },
			{ label: 'OpenSSH key manual', href: 'https://man.openbsd.org/ssh-keygen', note: 'The ssh-keygen reference.' },
		],
	},
];

export const pythonMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'Python essentials', href: '/02-python-git/python-essentials/' },
			{ label: 'Environments with uv', href: '/02-python-git/uv-environments/' },
			{ label: 'Notebooks and kernels', href: '/02-python-git/jupyter-kernels/' },
			{ label: 'Branch and merge workflow', href: '/02-python-git/git-workflow/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{ label: 'Mutable defaults and truthiness', href: '/02-python-git/python-behaviours/' },
			{ label: 'The four places a Git change can sit', href: '/02-python-git/git-history/' },
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Commit the lock file, not the environment folder', href: '/02-python-git/uv-environments/' },
			{ label: 'Register the kernel on the machine that runs the notebook', href: '/02-python-git/jupyter-kernels/' },
		],
	},
	{
		label: 'Out in the world',
		children: [
			{ label: 'uv documentation', href: 'https://docs.astral.sh/uv/', note: 'Current project and lock-file workflow.' },
			{ label: 'Pro Git', href: 'https://git-scm.com/book/en/v2', note: 'The free Git book.' },
			{ label: 'GitHub flow', href: 'https://docs.github.com/en/get-started/using-github/github-flow', note: 'Branch, review, and merge.' },
		],
	},
];

export const sweMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'Design for change', href: '/03-software-engineering/design-for-change/' },
			{ label: 'Debugging as evidence', href: '/03-software-engineering/debugging/' },
			{ label: 'Testing and continuous integration', href: '/03-software-engineering/testing/' },
			{ label: 'Working with coding agents', href: '/03-software-engineering/coding-agents/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{ label: 'Coupling and edit count', href: '/03-software-engineering/design-for-change/' },
			{ label: 'Requirements and review packets', href: '/03-software-engineering/requirements-review/' },
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Keep refactors separate from behaviour changes', href: '/03-software-engineering/design-for-change/' },
			{ label: 'Run the checks yourself', href: '/03-software-engineering/coding-agents/' },
		],
	},
	{
		label: 'Out in the world',
		children: [
			{ label: 'AGENTS.md', href: 'https://agents.md/', note: 'An open format for project instruction files.' },
			{ label: 'GitHub Actions docs', href: 'https://docs.github.com/en/actions', note: 'How recorded checks run on a push.' },
		],
	},
];

export const dataMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'Load a table and look at it', href: '/04-data-ml/pandas-and-eda/' },
			{ label: 'Cleaning and features', href: '/04-data-ml/cleaning-and-features/' },
			{ label: 'Models', href: '/04-data-ml/models/' },
			{ label: 'Metrics and pipelines', href: '/04-data-ml/metrics-tuning-pipelines/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{ label: 'Leakage from fitting before the split', href: '/04-data-ml/cleaning-and-features/' },
			{ label: 'Thresholds, precision, and recall', href: '/04-data-ml/metrics-tuning-pipelines/' },
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Fit preprocessing inside the fold', href: '/04-data-ml/metrics-tuning-pipelines/' },
			{ label: 'Keep the real class balance in validation', href: '/04-data-ml/metrics-tuning-pipelines/' },
		],
	},
	{
		label: 'Out in the world',
		children: [
			{ label: 'pandas documentation', href: 'https://pandas.pydata.org/docs/', note: 'Current table API.' },
			{ label: 'scikit-learn user guide', href: 'https://scikit-learn.org/stable/user_guide.html', note: 'Models, metrics, and pipelines.' },
			{
				label: 'scikit-learn 1.10',
				href: 'https://scikit-learn.org/stable/auto_examples/release_highlights/plot_release_highlights_1_10_0.html',
				note: 'Trees and forests can split on categories directly. Logistic regression now uses alpha, and C is deprecated.',
			},
		],
	},
];

export const netsMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'How a network learns', href: '/05-neural-nets/training-loop/' },
			{ label: 'Images and convolutions', href: '/05-neural-nets/vision/' },
			{ label: 'Time series without leakage', href: '/05-neural-nets/time-series/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{ label: 'Learning rate and overfitting', href: '/05-neural-nets/training-loop/' },
			{ label: 'Walk-forward validation', href: '/05-neural-nets/time-series/' },
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Keep a validation split for choosing settings', href: '/05-neural-nets/training-loop/' },
			{ label: 'Score a forecast on later dates', href: '/05-neural-nets/time-series/' },
		],
	},
	{
		label: 'Out in the world',
		children: [
			{ label: 'PyTorch tutorials', href: 'https://docs.pytorch.org/tutorials/', note: 'Current training examples.' },
			{
				label: 'PyTorch 2.16',
				href: 'https://pytorch.org/blog/pytorch-2-16-release-blog/',
				note: 'The deprecated TorchScript frontend APIs are removed. Use torch.export or torch.compile.',
			},
			{ label: 'Neural networks, visually', href: 'https://www.3blue1brown.com/?topic=neural-networks', note: 'A visual explanation of the same ideas.' },
		],
	},
];

export const agentsMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'Workflow or agent', href: '/10-agents/workflow-or-agent/' },
			{ label: 'Tools, the loop, and stopping rules', href: '/10-agents/tools-loop-and-stopping/' },
			{ label: 'Context, memory, and architectures', href: '/10-agents/context-memory-architectures/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{ label: 'Permission checks in the harness', href: '/10-agents/tools-loop-and-stopping/' },
			{ label: 'When a router is safer than a handoff', href: '/10-agents/context-memory-architectures/' },
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Cap steps, time, and cost', href: '/10-agents/tools-loop-and-stopping/' },
			{ label: 'Approve irreversible actions', href: '/10-agents/context-memory-architectures/' },
		],
	},
	{
		label: 'Out in the world',
		children: [
			{ label: 'MCP architecture', href: 'https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture', note: 'Hosts, clients, and servers, as of the 2026-07-28 specification.' },
			{ label: 'MCP tools', href: 'https://modelcontextprotocol.io/specification/2026-07-28/server/tools', note: 'How a server lists and runs tools.' },
			{ label: 'Building effective agents', href: 'https://www.anthropic.com/research/building-effective-agents', note: 'Prefer the simplest design that works.' },
		],
	},
];

export const safetyMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'Injection and permissions', href: '/11-safety-observability/injection-and-permissions/' },
			{ label: 'Traces and private data', href: '/11-safety-observability/traces-and-privacy/' },
			{ label: 'Cost per success', href: '/11-safety-observability/cost-and-governance/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{ label: 'The three risky ingredients', href: '/11-safety-observability/injection-and-permissions/' },
			{ label: 'Denials that never show up as errors', href: '/11-safety-observability/traces-and-privacy/' },
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Validate, authorise, then execute', href: '/11-safety-observability/injection-and-permissions/' },
			{ label: 'Keep personal data out of traces', href: '/11-safety-observability/traces-and-privacy/' },
		],
	},
	{
		label: 'Out in the world',
		children: [
			{ label: 'OWASP Top 10 for LLM applications', href: 'https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/', note: 'Prompt injection remains the first item in the 2026 list.' },
			{ label: 'OpenTelemetry GenAI conventions', href: 'https://github.com/open-telemetry/semantic-conventions-genai', note: 'The GenAI span conventions moved to this repository in 2026.' },
			{ label: 'GenAI observability overview', href: 'https://opentelemetry.io/blog/2026/genai-observability/', note: 'How model and tool spans show up in a trace.' },
		],
	},
];

export const mlopsMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'Configuration, logging, and containers', href: '/12-mlops/config-logging-containers/' },
			{ label: 'Data you can trust', href: '/12-mlops/data-you-can-trust/' },
			{ label: 'Hosting a model', href: '/12-mlops/hosting-a-model/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{ label: 'Docker layer caching', href: '/12-mlops/config-logging-containers/' },
			{ label: 'Prefill and decode', href: '/12-mlops/hosting-a-model/' },
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Stop or drop at a data gate', href: '/12-mlops/data-you-can-trust/' },
			{ label: 'Set the context cap from real requests', href: '/12-mlops/hosting-a-model/' },
		],
	},
	{
		label: 'Out in the world',
		children: [
			{ label: 'vLLM memory and KV cache', href: 'https://docs.vllm.ai/en/latest/configuration/optimization/', note: 'Current notes on GPU memory and cache sizing.' },
			{ label: 'Docker build cache', href: 'https://docs.docker.com/build/cache/', note: 'How layer cache and cache mounts differ.' },
			{ label: 'uv in Docker', href: 'https://docs.astral.sh/uv/guides/integration/docker/', note: 'Install dependencies before copying project code.' },
		],
	},
];

export const scopeMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'Scoping and discovery', href: '/13-scoping/scoping-and-discovery/' },
			{ label: 'Testable requirements and the approach ladder', href: '/13-scoping/requirements-and-approach/' },
			{ label: 'System design building blocks', href: '/13-scoping/system-design-blocks/' },
			{ label: 'Portfolio project ideas', href: '/13-scoping/portfolio-projects/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{ label: 'Acceptance criteria as rates', href: '/13-scoping/requirements-and-approach/' },
			{ label: 'The fourteen blocks', href: '/13-scoping/system-design-blocks/' },
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Write what is out of scope', href: '/13-scoping/scoping-and-discovery/' },
			{ label: 'Compare cost per correct answer', href: '/13-scoping/portfolio-projects/' },
		],
	},
	{
		label: 'Out in the world',
		children: [
			{ label: 'C4 model', href: 'https://c4model.com/', note: 'Context, containers, components, and code.' },
			{ label: 'FastAPI documentation', href: 'https://fastapi.tiangolo.com/', note: 'A common way to put a model behind an API.' },
		],
	},
];
