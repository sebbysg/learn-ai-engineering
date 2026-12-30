const VECTORS: Record<string, number[]> = {
	river: [0.9, 0.1, 0.2],
	money: [0.2, 0.85, 0.15],
	loan: [0.15, 0.7, 0.4],
};

function dot(a: number[], b: number[]): number {
	return a.reduce((sum, value, i) => sum + value * b[i], 0);
}

function length(a: number[]): number {
	return Math.sqrt(dot(a, a));
}

export function mountEmbedding(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="embedding"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const a = root.querySelector<HTMLSelectElement>('[data-vec-a]');
	const b = root.querySelector<HTMLSelectElement>('[data-vec-b]');
	const readout = root.querySelector('[data-vec-readout]');
	if (!a || !b || !readout) return;
	const paint = () => {
		const left = VECTORS[a.value];
		const right = VECTORS[b.value];
		const cosine = dot(left, right) / (length(left) * length(right));
		readout.textContent = `Cosine ${cosine.toFixed(2)}. Dot product ${dot(left, right).toFixed(2)}. A higher cosine means the toy vectors point in a more similar direction.`;
	};
	a.addEventListener('change', paint);
	b.addEventListener('change', paint);
	paint();
}
