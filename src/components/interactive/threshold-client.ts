const CASES: { score: number; positive: boolean }[] = [
	{ score: 0.08, positive: false },
	{ score: 0.12, positive: false },
	{ score: 0.18, positive: false },
	{ score: 0.22, positive: false },
	{ score: 0.27, positive: false },
	{ score: 0.31, positive: false },
	{ score: 0.34, positive: true },
	{ score: 0.38, positive: false },
	{ score: 0.41, positive: false },
	{ score: 0.44, positive: false },
	{ score: 0.47, positive: true },
	{ score: 0.49, positive: false },
	{ score: 0.52, positive: false },
	{ score: 0.55, positive: true },
	{ score: 0.58, positive: false },
	{ score: 0.61, positive: true },
	{ score: 0.66, positive: false },
	{ score: 0.7, positive: true },
	{ score: 0.74, positive: true },
	{ score: 0.79, positive: false },
	{ score: 0.83, positive: true },
	{ score: 0.88, positive: true },
	{ score: 0.91, positive: true },
	{ score: 0.95, positive: true },
];

function pct(n: number): string {
	return Number.isFinite(n) ? n.toFixed(2) : '—';
}

export function mountThreshold(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="threshold"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const slider = root.querySelector<HTMLInputElement>('[data-threshold]');
	const value = root.querySelector('[data-threshold-value]');
	const metrics = root.querySelector('[data-threshold-metrics]');
	const plot = root.querySelector<SVGSVGElement>('[data-threshold-plot]');
	if (!slider || !value || !metrics) return;

	const setBar = (barSel: string, valSel: string, n: number) => {
		const bar = root.querySelector<HTMLElement>(barSel);
		const label = root.querySelector(valSel);
		if (bar) bar.style.width = Number.isFinite(n) ? `${Math.round(n * 100)}%` : '0%';
		if (label) label.textContent = pct(n);
	};

	const paint = () => {
		const cut = Number(slider.value);
		let tp = 0;
		let fp = 0;
		let tn = 0;
		let fn = 0;
		for (const row of CASES) {
			const flagged = row.score >= cut;
			if (row.positive && flagged) tp += 1;
			else if (!row.positive && flagged) fp += 1;
			else if (!row.positive && !flagged) tn += 1;
			else fn += 1;
		}
		const precision = tp + fp === 0 ? Number.NaN : tp / (tp + fp);
		const recall = tp + fn === 0 ? Number.NaN : tp / (tp + fn);
		const f1 = precision + recall === 0 ? Number.NaN : (2 * precision * recall) / (precision + recall);
		value.textContent = cut.toFixed(2);
		const set = (sel: string, n: number) => {
			const cell = root.querySelector(sel);
			if (cell) cell.textContent = String(n);
		};
		set('[data-tn]', tn);
		set('[data-fp]', fp);
		set('[data-fn]', fn);
		set('[data-tp]', tp);
		setBar('[data-bar-precision]', '[data-val-precision]', precision);
		setBar('[data-bar-recall]', '[data-val-recall]', recall);
		setBar('[data-bar-f1]', '[data-val-f1]', f1);

		if (plot) {
			const padL = 24;
			const padR = 24;
			const w = 520 - padL - padR;
			const xOf = (s: number) => padL + s * w;
			const cutX = xOf(cut);

			const dots = CASES.map((row) => {
				const cx = xOf(row.score).toFixed(1);
				const cy = row.positive ? 42 : 84;
				const flagged = row.score >= cut;
				const correct = (row.positive && flagged) || (!row.positive && !flagged);
				const fill = row.positive ? 'var(--sl-color-accent)' : 'var(--sl-color-gray-3)';
				const stroke = correct ? 'var(--sl-color-black)' : 'var(--lae-warm)';
				const sw = correct ? 1.5 : 2.6;
				return `<circle cx="${cx}" cy="${cy}" r="6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
			}).join('');

			plot.innerHTML = `
				<rect x="${cutX.toFixed(1)}" y="16" width="${(520 - padR - cutX).toFixed(1)}" height="90" fill="var(--sl-color-accent)" opacity="0.1" rx="4" />
				<line x1="${padL}" y1="106" x2="${520 - padR}" y2="106" stroke="var(--sl-color-hairline-light)" stroke-width="1.2" />
				<text x="${padL}" y="122" fill="var(--sl-color-gray-2)" font-size="10" font-family="ui-monospace, monospace">0.00</text>
				<text x="${xOf(0.5).toFixed(1)}" y="122" text-anchor="middle" fill="var(--sl-color-gray-2)" font-size="10" font-family="ui-monospace, monospace">0.50</text>
				<text x="${520 - padR}" y="122" text-anchor="end" fill="var(--sl-color-gray-2)" font-size="10" font-family="ui-monospace, monospace">1.00</text>
				<text x="${padL}" y="27" fill="var(--sl-color-accent)" font-size="10" font-weight="700" font-family="system-ui, sans-serif">Actual positive</text>
				<text x="${padL}" y="70" fill="var(--sl-color-gray-2)" font-size="10" font-weight="700" font-family="system-ui, sans-serif">Actual negative (orange ring = error)</text>
				${dots}
				<line x1="${cutX.toFixed(1)}" y1="12" x2="${cutX.toFixed(1)}" y2="108" stroke="var(--lae-warm)" stroke-width="2.5" stroke-dasharray="4 3" />
				<rect x="${(cutX - 24).toFixed(1)}" y="2" width="48" height="16" rx="8" fill="var(--lae-warm)" />
				<text x="${cutX.toFixed(1)}" y="13.5" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700" font-family="ui-monospace, monospace">${cut.toFixed(2)}</text>
			`;
		}

		metrics.textContent = `Precision ${pct(precision)}. Recall ${pct(recall)}. F1 ${pct(f1)}. A lower cut-off finds more positives and also raises false alarms.`;
	};

	slider.addEventListener('input', paint);
	paint();
}
