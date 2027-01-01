export type ThemePref = 'auto' | 'light' | 'dark';
export type FontPref = 'default' | 'atkinson' | 'opendyslexic' | 'serif';

export interface A11yPrefs {
	font: FontPref;
	scale: number;
}

const THEME_KEY = 'starlight-theme';
const A11Y_KEY = 'learn-ai-engineering:a11y:v1';
export const SCALES = [0.9, 1, 1.15, 1.3, 1.45] as const;

const VALID_FONTS: FontPref[] = ['default', 'atkinson', 'opendyslexic', 'serif'];

function getSystemTheme(): 'light' | 'dark' {
	return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function loadThemePref(): ThemePref {
	try {
		const stored = localStorage.getItem(THEME_KEY);
		if (stored === 'light' || stored === 'dark') return stored;
	} catch {
		// ignore
	}
	return 'auto';
}

export function saveThemePref(pref: ThemePref): void {
	const resolved = pref === 'auto' ? getSystemTheme() : pref;
	document.documentElement.dataset.theme = resolved;
	try {
		localStorage.setItem(THEME_KEY, pref === 'light' || pref === 'dark' ? pref : '');
	} catch {
		// ignore
	}
}

export function loadA11yPrefs(): A11yPrefs {
	try {
		const raw = localStorage.getItem(A11Y_KEY);
		if (raw) {
			const parsed = JSON.parse(raw) as Partial<A11yPrefs>;
			const font = VALID_FONTS.includes(parsed.font as FontPref) ? (parsed.font as FontPref) : 'default';
			const scale =
				typeof parsed.scale === 'number' && parsed.scale >= 0.85 && parsed.scale <= 1.5
					? parsed.scale
					: 1;
			return { font, scale };
		}
	} catch {
		// ignore
	}
	return { font: 'default', scale: 1 };
}

export function applyA11yPrefs(prefs: A11yPrefs): void {
	if (prefs.font === 'default') {
		delete document.documentElement.dataset.font;
	} else {
		document.documentElement.dataset.font = prefs.font;
	}
	document.documentElement.style.setProperty('--lae-font-scale', String(prefs.scale));
	try {
		localStorage.setItem(A11Y_KEY, JSON.stringify(prefs));
	} catch {
		// ignore
	}
}

function buildDialog(): HTMLDialogElement {
	const existing = document.getElementById('lae-a11y-dialog') as HTMLDialogElement | null;
	if (existing) return existing;

	const dialog = document.createElement('dialog');
	dialog.id = 'lae-a11y-dialog';
	dialog.className = 'lae-a11y-dialog';
	dialog.setAttribute('aria-labelledby', 'lae-a11y-title');
	dialog.innerHTML = `
		<div class="lae-a11y-head">
			<h2 id="lae-a11y-title">Display &amp; accessibility</h2>
			<button type="button" class="lae-a11y-close" data-a11y-close aria-label="Close display settings">&times;</button>
		</div>
		<div class="lae-a11y-body">
			<fieldset class="lae-a11y-group">
				<legend>Colour mode</legend>
				<div class="lae-a11y-seg">
					<button type="button" class="lae-a11y-opt" data-a11y-theme="light" aria-pressed="false">Light</button>
					<button type="button" class="lae-a11y-opt" data-a11y-theme="dark" aria-pressed="false">Dark</button>
					<button type="button" class="lae-a11y-opt" data-a11y-theme="auto" aria-pressed="false">Auto</button>
				</div>
			</fieldset>

			<fieldset class="lae-a11y-group">
				<legend>Font family</legend>
				<div class="lae-a11y-fonts">
					<button type="button" class="lae-a11y-font-btn" data-a11y-font="default" aria-pressed="false">
						<strong class="lae-font-sample-default">Default Sans</strong>
						<span>Clean system sans-serif</span>
					</button>
					<button type="button" class="lae-a11y-font-btn" data-a11y-font="atkinson" aria-pressed="false">
						<strong class="lae-font-sample-atkinson">Atkinson Hyperlegible</strong>
						<span>Distinct letterforms (1/I/l, 0/O)</span>
					</button>
					<button type="button" class="lae-a11y-font-btn" data-a11y-font="opendyslexic" aria-pressed="false">
						<strong class="lae-font-sample-opendyslexic">OpenDyslexic</strong>
						<span>Weighted bottoms &amp; wider spacing</span>
					</button>
					<button type="button" class="lae-a11y-font-btn" data-a11y-font="serif" aria-pressed="false">
						<strong class="lae-font-sample-serif">Readable Serif</strong>
						<span>Classic long-form reading serif</span>
					</button>
				</div>
			</fieldset>

			<fieldset class="lae-a11y-group">
				<legend>Text size</legend>
				<div class="lae-a11y-size-row">
					<button type="button" class="lae-a11y-size-btn" data-a11y-smaller aria-label="Decrease text size">A&minus;</button>
					<span class="lae-a11y-size-readout" data-a11y-size-label aria-live="polite">100%</span>
					<button type="button" class="lae-a11y-size-btn" data-a11y-larger aria-label="Increase text size">A+</button>
				</div>
				<div class="lae-a11y-presets">
					<button type="button" class="lae-a11y-chip" data-a11y-scale="0.9" aria-pressed="false">90%</button>
					<button type="button" class="lae-a11y-chip" data-a11y-scale="1" aria-pressed="false">100% (Default)</button>
					<button type="button" class="lae-a11y-chip" data-a11y-scale="1.15" aria-pressed="false">115%</button>
					<button type="button" class="lae-a11y-chip" data-a11y-scale="1.3" aria-pressed="false">130%</button>
					<button type="button" class="lae-a11y-chip" data-a11y-scale="1.45" aria-pressed="false">145%</button>
				</div>
			</fieldset>

			<div class="lae-a11y-preview">
				<span class="lae-a11y-preview-label">Live preview</span>
				The quick brown fox jumps over 10 lazy dogs. Clear text makes studying easier.
			</div>
		</div>
		<div class="lae-a11y-foot">
			<button type="button" class="lae-a11y-reset" data-a11y-reset>Reset defaults</button>
			<button type="button" class="lae-a11y-done" data-a11y-done>Done</button>
		</div>
	`;

	document.body.append(dialog);
	return dialog;
}

export function mountA11yControls(): void {
	if (document.documentElement.dataset.a11yMounted === 'true') return;
	document.documentElement.dataset.a11yMounted = 'true';

	const dialog = buildDialog();
	let themePref = loadThemePref();
	let prefs = loadA11yPrefs();

	const syncUI = () => {
		const effectiveTheme = themePref === 'auto' ? getSystemTheme() : themePref;
		document.querySelectorAll<HTMLButtonElement>('[data-a11y-theme-quick]').forEach((btn) => {
			btn.dataset.mode = effectiveTheme;
			btn.setAttribute(
				'aria-label',
				effectiveTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
			);
			btn.setAttribute(
				'title',
				effectiveTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
			);
		});

		dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-theme]').forEach((btn) => {
			btn.setAttribute('aria-pressed', btn.dataset.a11yTheme === themePref ? 'true' : 'false');
		});

		dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-font]').forEach((btn) => {
			btn.setAttribute('aria-pressed', btn.dataset.a11yFont === prefs.font ? 'true' : 'false');
		});

		const label = dialog.querySelector('[data-a11y-size-label]');
		if (label) label.textContent = `${Math.round(prefs.scale * 100)}%`;

		const idx = SCALES.findIndex((s) => Math.abs(s - prefs.scale) < 0.01);
		const smaller = dialog.querySelector<HTMLButtonElement>('[data-a11y-smaller]');
		const larger = dialog.querySelector<HTMLButtonElement>('[data-a11y-larger]');
		if (smaller) smaller.disabled = prefs.scale <= SCALES[0] + 0.001;
		if (larger) larger.disabled = prefs.scale >= SCALES[SCALES.length - 1] - 0.001;
		void idx;

		dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-scale]').forEach((btn) => {
			const val = Number(btn.dataset.a11yScale);
			btn.setAttribute('aria-pressed', Math.abs(val - prefs.scale) < 0.01 ? 'true' : 'false');
		});
	};

	// Apply initial state
	saveThemePref(themePref);
	applyA11yPrefs(prefs);
	syncUI();

	// Quick theme toggle buttons in header / mobile drawer
	document.querySelectorAll<HTMLButtonElement>('[data-a11y-theme-quick]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
			themePref = current === 'dark' ? 'light' : 'dark';
			saveThemePref(themePref);
			syncUI();
		});
	});

	// Open settings buttons in header / mobile drawer
	document.querySelectorAll<HTMLButtonElement>('[data-a11y-open]').forEach((btn) => {
		btn.addEventListener('click', () => {
			syncUI();
			if (!dialog.open) dialog.showModal();
		});
	});

	// Dialog controls
	dialog.querySelector('[data-a11y-close]')?.addEventListener('click', () => dialog.close());
	dialog.querySelector('[data-a11y-done]')?.addEventListener('click', () => dialog.close());
	dialog.addEventListener('click', (event) => {
		if (event.target === dialog) dialog.close();
	});

	dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-theme]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const next = btn.dataset.a11yTheme as ThemePref;
			themePref = next === 'light' || next === 'dark' ? next : 'auto';
			saveThemePref(themePref);
			syncUI();
		});
	});

	dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-font]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const next = btn.dataset.a11yFont as FontPref;
			if (!VALID_FONTS.includes(next)) return;
			prefs = { ...prefs, font: next };
			applyA11yPrefs(prefs);
			syncUI();
		});
	});

	dialog.querySelector('[data-a11y-smaller]')?.addEventListener('click', () => {
		const prev = [...SCALES].reverse().find((s) => s < prefs.scale - 0.001);
		if (prev !== undefined) {
			prefs = { ...prefs, scale: prev };
			applyA11yPrefs(prefs);
			syncUI();
		}
	});

	dialog.querySelector('[data-a11y-larger]')?.addEventListener('click', () => {
		const next = SCALES.find((s) => s > prefs.scale + 0.001);
		if (next !== undefined) {
			prefs = { ...prefs, scale: next };
			applyA11yPrefs(prefs);
			syncUI();
		}
	});

	dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-scale]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const next = Number(btn.dataset.a11yScale);
			if (!Number.isFinite(next)) return;
			prefs = { ...prefs, scale: next };
			applyA11yPrefs(prefs);
			syncUI();
		});
	});

	dialog.querySelector('[data-a11y-reset]')?.addEventListener('click', () => {
		themePref = 'auto';
		prefs = { font: 'default', scale: 1 };
		saveThemePref(themePref);
		applyA11yPrefs(prefs);
		syncUI();
	});

	window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => {
		if (themePref === 'auto') {
			saveThemePref('auto');
			syncUI();
		}
	});
}
