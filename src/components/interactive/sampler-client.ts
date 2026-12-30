const LOGITS: { token: string; logit: number }[] = [
	{ token: 'refund', logit: 2.4 },
	{ token: 'return', logit: 1.6 },
	{ token: 'policy', logit: 0.7 },
	{ token: 'banana', logit: -0.4 },
	{ token: 'maybe', logit: -1.1 },
];

function distribution(temp: number, topP: number) {
	const scaled = LOGITS.map((row) => Math.exp(row.logit / temp));
	const total = scaled.reduce((sum, value) => sum + value, 0);
	const rows = LOGITS.map((row, i) => ({ token: row.token, p: scaled[i] / total, kept: false }));
	const ranked = [...rows].sort((a, b) => b.p - a.p);
	let cumulative = 0;
	for (const row of ranked) {
		row.kept = true;
		cumulative += row.p;
		if (cumulative >= topP) break;
	}
	const keptTotal = rows.filter((row) => row.kept).reduce((sum, row) => sum + row.p, 0);
	for (const row of rows) row.p = row.kept ? row.p / keptTotal : 0;
	return rows;
}

export function mountSampler(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="sampler"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const temp = root.querySelector<HTMLInputElement>('[data-temp]');
	const topP = root.querySelector<HTMLInputElement>('[data-topp]');
	const tempValue = root.querySelector('[data-temp-value]');
	const topValue = root.querySelector('[data-topp-value]');
	const body = root.querySelector('[data-sample-body]');
	const draw = root.querySelector('[data-sample-draw]');
	const result = root.querySelector('[data-sample-draw-result]');
	if (!temp || !topP || !tempValue || !topValue || !body || !draw || !result) return;

	const paint = () => {
		tempValue.textContent = Number(temp.value).toFixed(1);
		topValue.textContent = Number(topP.value).toFixed(2);
		body.replaceChildren();
		for (const row of distribution(Number(temp.value), Number(topP.value))) {
			const tr = document.createElement('tr');
			tr.innerHTML = `<td>${row.token}</td><td>${row.p.toFixed(2)}</td><td>${row.kept ? 'yes' : 'no'}</td>`;
			body.append(tr);
		}
	};

	draw.addEventListener('click', () => {
		const rows = distribution(Number(temp.value), Number(topP.value)).filter((row) => row.kept);
		let pick = Math.random();
		let chosen = rows[rows.length - 1]?.token ?? '';
		for (const row of rows) {
			pick -= row.p;
			if (pick <= 0) {
				chosen = row.token;
				break;
			}
		}
		result.textContent = `Drew “${chosen}”.`;
	});
	temp.addEventListener('input', paint);
	topP.addEventListener('input', paint);
	paint();
}
