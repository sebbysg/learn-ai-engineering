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
			const slice = source.slice(start, end);
			const leadLap = n > 1 && lap > 0 ? Math.min(lap, slice.length) : 0;

			const item = document.createElement('li');
			item.className = 'chunk-card';

			const head = document.createElement('div');
			head.className = 'chunk-head';
			head.innerHTML = `<span>Chunk ${n}</span><span>${slice.length} chars${leadLap ? ` · ${leadLap} overlap` : ''}</span>`;

			const body = document.createElement('div');
			if (leadLap > 0) {
				const mark = document.createElement('span');
				mark.className = 'chunk-overlap';
				mark.title = 'Repeated overlap from previous chunk';
				mark.textContent = slice.slice(0, leadLap);
				body.append(mark, document.createTextNode(slice.slice(leadLap)));
			} else {
				body.textContent = slice;
			}

			item.append(head, body);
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
