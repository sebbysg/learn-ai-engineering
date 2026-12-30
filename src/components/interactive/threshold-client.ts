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
	if (!slider || !value || !metrics) return;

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
		metrics.textContent = `Precision ${pct(precision)}. Recall ${pct(recall)}. F1 ${pct(f1)}. A lower cut-off finds more positives and also raises false alarms.`;
	};

	slider.addEventListener('input', paint);
	paint();
}
