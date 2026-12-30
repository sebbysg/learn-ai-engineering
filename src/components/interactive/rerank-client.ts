const BEFORE = [
	'Canteen opening hours',
	'Dental claims after probation need a receipt',
	'Car park map',
	'Staff on probation may not claim dental benefits',
];
const AFTER = [
	'Staff on probation may not claim dental benefits',
	'Dental claims after probation need a receipt',
	'Canteen opening hours',
	'Car park map',
];

export function mountRerank(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="rerank"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const button = root.querySelector<HTMLButtonElement>('[data-rerank-toggle]');
	const list = root.querySelector('[data-rerank-list]');
	if (!button || !list) return;
	let reranked = false;
	const paint = () => {
		list.replaceChildren();
		for (const item of reranked ? AFTER : BEFORE) {
			const li = document.createElement('li');
			li.textContent = item;
			list.append(li);
		}
		button.textContent = reranked ? 'Show original ranking' : 'Show reranked order';
	};
	button.addEventListener('click', () => {
		reranked = !reranked;
		paint();
	});
	paint();
}
