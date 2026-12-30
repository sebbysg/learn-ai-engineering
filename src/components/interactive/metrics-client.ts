const LABELS = ['Dental exclusion', 'Optical form HR-27B', 'Canteen menu', 'Receipt rule', 'Car park map'];

function dcg(rels: number[], k: number): number {
	return rels.slice(0, k).reduce((sum, rel, i) => sum + rel / Math.log2(i + 2), 0);
}

export function mountMetrics(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="metrics"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const rows = root.querySelector('[data-metric-rows]');
	const kInput = root.querySelector<HTMLInputElement>('[data-metric-k]');
	const kValue = root.querySelector('[data-metric-k-value]');
	const readout = root.querySelector('[data-metric-readout]');
	if (!rows || !kInput || !kValue || !readout) return;
	const relevant = [false, true, false, false, true];
	LABELS.forEach((label, index) => {
		const wrap = document.createElement('label');
		wrap.className = 'ix-choice';
		const box = document.createElement('input');
		box.type = 'checkbox';
		box.checked = relevant[index];
		box.addEventListener('change', () => {
			relevant[index] = box.checked;
			paint();
		});
		wrap.append(box, document.createTextNode(`Rank ${index + 1}: ${label}`));
		rows.append(wrap);
	});

	const paint = () => {
		const k = Number(kInput.value);
		kValue.textContent = String(k);
		const rels = relevant.map((flag) => (flag ? 1 : 0));
		const total = rels.reduce((sum, value) => sum + value, 0);
		const found = rels.slice(0, k).reduce((sum, value) => sum + value, 0);
		const recall = total === 0 ? 0 : found / total;
		const first = rels.findIndex((value) => value === 1);
		const mrr = first === -1 ? 0 : 1 / (first + 1);
		const ideal = [...rels].sort((a, b) => b - a);
		const ndcg = dcg(ideal, k) === 0 ? 0 : dcg(rels, k) / dcg(ideal, k);
		readout.textContent = `Recall@${k} ${recall.toFixed(2)}. MRR ${mrr.toFixed(2)}. nDCG@${k} ${ndcg.toFixed(2)}.`;
	};
	kInput.addEventListener('input', paint);
	paint();
}
