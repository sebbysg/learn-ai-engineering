export type ThemePref = 'auto' | 'light' | 'dark';
export type FontPref = 'default' | 'atkinson' | 'opendyslexic' | 'serif';
export type ContrastPref = 'default' | 'high';
export type MotionPref = 'default' | 'reduced';
export type SpacingPref = 'default' | 'relaxed' | 'wide';
export type WidthPref = 'narrow' | 'default' | 'wide';

export interface A11yPrefs {
	font: FontPref;
	scale: number;
	contrast: ContrastPref;
	motion: MotionPref;
	spacing: SpacingPref;
	width: WidthPref;
}

const THEME_KEY = 'starlight-theme';
const A11Y_KEY = 'learn-ai-engineering:a11y:v1';
export const SCALES = [0.9, 1, 1.15, 1.3, 1.45] as const;

const VALID_FONTS: FontPref[] = ['default', 'atkinson', 'opendyslexic', 'serif'];
const VALID_SPACINGS: SpacingPref[] = ['default', 'relaxed', 'wide'];
const VALID_WIDTHS: WidthPref[] = ['narrow', 'default', 'wide'];

const DEFAULT_PREFS: A11yPrefs = {
	font: 'default',
	scale: 1,
	contrast: 'default',
	motion: 'default',
	spacing: 'default',
	width: 'default',
};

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
			return {
				font: VALID_FONTS.includes(parsed.font as FontPref) ? (parsed.font as FontPref) : 'default',
				scale:
					typeof parsed.scale === 'number' && parsed.scale >= 0.85 && parsed.scale <= 1.5
						? parsed.scale
						: 1,
				contrast: parsed.contrast === 'high' ? 'high' : 'default',
				motion: parsed.motion === 'reduced' ? 'reduced' : 'default',
				spacing: VALID_SPACINGS.includes(parsed.spacing as SpacingPref)
					? (parsed.spacing as SpacingPref)
					: 'default',
				width: VALID_WIDTHS.includes(parsed.width as WidthPref) ? (parsed.width as WidthPref) : 'default',
			};
		}
	} catch {
		// ignore
	}
	return { ...DEFAULT_PREFS };
}

function setDataAttr(name: string, value: string, defaultVal = 'default'): void {
	if (value === defaultVal) delete document.documentElement.dataset[name];
	else document.documentElement.dataset[name] = value;
}

export function applyA11yPrefs(prefs: A11yPrefs): void {
	setDataAttr('font', prefs.font);
	setDataAttr('contrast', prefs.contrast);
	setDataAttr('motion', prefs.motion);
	setDataAttr('spacing', prefs.spacing);
	setDataAttr('width', prefs.width);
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
				<legend>Contrast &amp; motion</legend>
				<div class="lae-a11y-toggles">
					<button type="button" class="lae-a11y-toggle" data-a11y-contrast aria-pressed="false">
						<span>High contrast</span>
						<span class="lae-switch-pill" aria-hidden="true"></span>
					</button>
					<button type="button" class="lae-a11y-toggle" data-a11y-motion aria-pressed="false">
						<span>Reduce motion</span>
						<span class="lae-switch-pill" aria-hidden="true"></span>
					</button>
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

			<fieldset class="lae-a11y-group">
				<legend>Line spacing</legend>
				<div class="lae-a11y-seg">
					<button type="button" class="lae-a11y-opt" data-a11y-spacing="default" aria-pressed="false">Standard</button>
					<button type="button" class="lae-a11y-opt" data-a11y-spacing="relaxed" aria-pressed="false">Relaxed</button>
					<button type="button" class="lae-a11y-opt" data-a11y-spacing="wide" aria-pressed="false">Wide</button>
				</div>
			</fieldset>

			<fieldset class="lae-a11y-group">
				<legend>Reading width</legend>
				<div class="lae-a11y-seg">
					<button type="button" class="lae-a11y-opt" data-a11y-width="narrow" aria-pressed="false">Focused</button>
					<button type="button" class="lae-a11y-opt" data-a11y-width="default" aria-pressed="false">Standard</button>
					<button type="button" class="lae-a11y-opt" data-a11y-width="wide" aria-pressed="false">Wide</button>
				</div>
			</fieldset>

			<div class="lae-a11y-preview">
				<span class="lae-a11y-preview-label">Live preview</span>
				The quick brown fox jumps over 10 lazy dogs. Clear spacing and contrast make studying easier.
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

		dialog
			.querySelector<HTMLButtonElement>('[data-a11y-contrast]')
			?.setAttribute('aria-pressed', prefs.contrast === 'high' ? 'true' : 'false');

		dialog
			.querySelector<HTMLButtonElement>('[data-a11y-motion]')
			?.setAttribute('aria-pressed', prefs.motion === 'reduced' ? 'true' : 'false');

		dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-font]').forEach((btn) => {
			btn.setAttribute('aria-pressed', btn.dataset.a11yFont === prefs.font ? 'true' : 'false');
		});

		const label = dialog.querySelector('[data-a11y-size-label]');
		if (label) label.textContent = `${Math.round(prefs.scale * 100)}%`;

		const smaller = dialog.querySelector<HTMLButtonElement>('[data-a11y-smaller]');
		const larger = dialog.querySelector<HTMLButtonElement>('[data-a11y-larger]');
		if (smaller) smaller.disabled = prefs.scale <= SCALES[0] + 0.001;
		if (larger) larger.disabled = prefs.scale >= SCALES[SCALES.length - 1] - 0.001;

		dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-scale]').forEach((btn) => {
			const val = Number(btn.dataset.a11yScale);
			btn.setAttribute('aria-pressed', Math.abs(val - prefs.scale) < 0.01 ? 'true' : 'false');
		});

		dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-spacing]').forEach((btn) => {
			btn.setAttribute('aria-pressed', btn.dataset.a11ySpacing === prefs.spacing ? 'true' : 'false');
		});

		dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-width]').forEach((btn) => {
			btn.setAttribute('aria-pressed', btn.dataset.a11yWidth === prefs.width ? 'true' : 'false');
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

	dialog.querySelector('[data-a11y-contrast]')?.addEventListener('click', () => {
		prefs = { ...prefs, contrast: prefs.contrast === 'high' ? 'default' : 'high' };
		applyA11yPrefs(prefs);
		syncUI();
	});

	dialog.querySelector('[data-a11y-motion]')?.addEventListener('click', () => {
		prefs = { ...prefs, motion: prefs.motion === 'reduced' ? 'default' : 'reduced' };
		applyA11yPrefs(prefs);
		syncUI();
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

	dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-spacing]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const next = btn.dataset.a11ySpacing as SpacingPref;
			if (!VALID_SPACINGS.includes(next)) return;
			prefs = { ...prefs, spacing: next };
			applyA11yPrefs(prefs);
			syncUI();
		});
	});

	dialog.querySelectorAll<HTMLButtonElement>('[data-a11y-width]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const next = btn.dataset.a11yWidth as WidthPref;
			if (!VALID_WIDTHS.includes(next)) return;
			prefs = { ...prefs, width: next };
			applyA11yPrefs(prefs);
			syncUI();
		});
	});

	dialog.querySelector('[data-a11y-reset]')?.addEventListener('click', () => {
		themePref = 'auto';
		prefs = { ...DEFAULT_PREFS };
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
