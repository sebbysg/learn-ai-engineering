export function mountChunk(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="chunk"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const text = root.querySelector<HTMLTextAreaElement>('[data-chunk-text]');
	const size = root.querySelector<HTMLInputElement>('[data-chunk-size]');
	const overlap = root.querySelector<HTMLInputElement>('[data-chunk-overlap]');
	const sizeValue = root.querySelector('[data-chunk-size-value]');
	const overlapValue = root.querySelector('[data-chunk-overlap-value]');
	const list = root.querySelector('[data-chunk-list]');
	if (!text || !size || !overlap || !sizeValue || !overlapValue || !list) return;
	const paint = () => {
		const width = Number(size.value);
		const lap = Math.min(Number(overlap.value), width - 1);
		sizeValue.textContent = String(width);
		overlapValue.textContent = String(lap);
		const source = text.value;
		list.replaceChildren();
		let start = 0;
		let n = 1;
		while (start < source.length) {
			const end = Math.min(source.length, start + width);
			const item = document.createElement('li');
			item.textContent = `Chunk ${n}: ${source.slice(start, end)}`;
			list.append(item);
			if (end === source.length) break;
			start = end - lap;
			n += 1;
		}
	};
	text.addEventListener('input', paint);
	size.addEventListener('input', paint);
	overlap.addEventListener('input', paint);
	paint();
}
