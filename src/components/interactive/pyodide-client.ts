const PYODIDE_VERSION = '314.0.8';
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

type Pyodide = {
	runPythonAsync: (code: string) => Promise<unknown>;
	loadPackage: (names: string | string[]) => Promise<unknown>;
	globals: {
		get: (name: string) => unknown;
		set: (name: string, value: unknown) => void;
	};
};

declare global {
	interface Window {
		loadPyodide?: (options: { indexURL: string }) => Promise<Pyodide>;
	}
}

let runtime: Promise<Pyodide> | null = null;
const loaded = new Set<string>();

function loadScript(): Promise<void> {
	if (window.loadPyodide) return Promise.resolve();
	return new Promise((resolve, reject) => {
		const script = document.createElement('script');
		script.src = `${INDEX_URL}pyodide.js`;
		script.onload = () => resolve();
		script.onerror = () => reject(new Error('Could not download the Python runtime.'));
		document.head.append(script);
	});
}

export function getPyodide(onStatus: (message: string) => void): Promise<Pyodide> {
	if (!runtime) {
		runtime = (async () => {
			onStatus('Downloading Python. This happens once, and only when you run a cell.');
			await loadScript();
			if (!window.loadPyodide) throw new Error('Python runtime did not start.');
			onStatus('Starting Python…');
			return window.loadPyodide({ indexURL: INDEX_URL });
		})().catch((error) => {
			runtime = null;
			throw error;
		});
	}
	return runtime;
}

export async function ensurePackages(
	pyodide: Pyodide,
	packages: string[],
	onStatus: (message: string) => void,
): Promise<void> {
	const missing = packages.filter((name) => name && !loaded.has(name));
	if (missing.length === 0) return;
	onStatus(`Loading ${missing.join(' and ')}…`);
	await pyodide.loadPackage(missing);
	for (const name of missing) loaded.add(name);
}

const RUNNER = `
import io, contextlib
_stdout = io.StringIO()
_stderr = io.StringIO()
_table = ""
_error = ""
try:
    with contextlib.redirect_stdout(_stdout), contextlib.redirect_stderr(_stderr):
        _ns = {}
        exec(_user_code, _ns, _ns)
        _lines = [line for line in _user_code.splitlines() if line.strip() and not line.strip().startswith("#")]
        if _lines:
            _last = _lines[-1].strip()
            _starters = ("def ", "class ", "if ", "for ", "while ", "with ", "try", "return", "import ", "from ", "print(", "raise ", "assert ")
            if not _last.startswith(_starters) and "=" not in _last.split("#")[0]:
                try:
                    _value = eval(_last, _ns, _ns)
                except Exception:
                    _value = None
                if _value is not None and hasattr(_value, "to_string"):
                    _table = _value.to_string()
                elif _value is not None:
                    print(_value)
except Exception as exc:
    _error = type(exc).__name__ + ": " + str(exc)
_stdout_text = _stdout.getvalue()
_stderr_text = _stderr.getvalue()
`;

function readGlobal(pyodide: Pyodide, name: string): string {
	const value = pyodide.globals.get(name);
	return typeof value === 'string' ? value : '';
}

export async function runCell(
	code: string,
	packages: string[],
	onStatus: (message: string) => void,
): Promise<{ stdout: string; stderr: string; table: string }> {
	const pyodide = await getPyodide(onStatus);
	await ensurePackages(pyodide, packages, onStatus);
	onStatus('Running…');
	pyodide.globals.set('_user_code', code);
	await pyodide.runPythonAsync(RUNNER);
	const error = readGlobal(pyodide, '_error');
	return {
		stdout: readGlobal(pyodide, '_stdout_text'),
		stderr: [readGlobal(pyodide, '_stderr_text'), error].filter((part) => part.trim()).join('\n'),
		table: readGlobal(pyodide, '_table'),
	};
}

export function mountCodeCells(): void {
	for (const root of document.querySelectorAll<HTMLElement>('[data-code-cell]')) {
		if (root.dataset.ready === 'true') continue;
		root.dataset.ready = 'true';
		const editor = root.querySelector<HTMLTextAreaElement>('textarea[spellcheck="false"]');
		const output = root.querySelector<HTMLElement>('[data-output]');
		const status = root.querySelector<HTMLElement>('[data-status]');
		const run = root.querySelector<HTMLButtonElement>('[data-run]');
		const reset = root.querySelector<HTMLButtonElement>('[data-reset]');
		const check = root.querySelector<HTMLButtonElement>('[data-check]');
		if (!editor || !output || !status || !run || !reset) continue;
		const starter = editor.value;
		const packages = (root.dataset.packages ?? '')
			.split(',')
			.map((item) => item.trim())
			.filter(Boolean);
		const checkCode = root.querySelector('[data-check-src]')?.textContent ?? '';

		const show = (result: { stdout: string; stderr: string; table: string }) => {
			output.replaceChildren();
			if (result.table) {
				const pre = document.createElement('pre');
				pre.className = 'code-table';
				pre.textContent = result.table;
				output.append(pre);
			}
			if (result.stdout.trim()) {
				const pre = document.createElement('pre');
				pre.textContent = result.stdout.trimEnd();
				output.append(pre);
			}
			if (result.stderr.trim()) {
				const pre = document.createElement('pre');
				pre.className = 'code-error';
				pre.textContent = result.stderr.trim();
				output.append(pre);
			}
			if (!result.table && !result.stdout.trim() && !result.stderr.trim()) {
				output.textContent = 'The cell ran and printed nothing.';
			}
		};

		const execute = async (source: string) => {
			run.disabled = true;
			if (check) check.disabled = true;
			status.textContent = 'Working…';
			delete status.dataset.tone;
			output.textContent = '';
			try {
				const result = await runCell(source, packages, (message) => {
					status.textContent = message;
				});
				show(result);
				status.textContent = result.stderr.trim() ? 'Finished with an error.' : 'Finished.';
				return result;
			} catch (error) {
				status.textContent = error instanceof Error ? error.message : 'Python could not start.';
				return null;
			} finally {
				run.disabled = false;
				if (check) check.disabled = false;
			}
		};

		run.addEventListener('click', () => {
			void execute(editor.value);
		});
		reset.addEventListener('click', () => {
			editor.value = starter;
			output.textContent = '';
			status.textContent = 'Reset to the starter code.';
			delete status.dataset.tone;
		});
		check?.addEventListener('click', () => {
			void execute(`${editor.value}\n\n${checkCode}`).then((result) => {
				if (!result) return;
				const ok = result.stdout.includes('CHECK PASSED') && !result.stderr.trim();
				status.textContent = ok ? 'Check passed.' : 'Check did not pass. Read the output and try again.';
				status.dataset.tone = ok ? 'ok' : 'bad';
			});
		});
	}
}
