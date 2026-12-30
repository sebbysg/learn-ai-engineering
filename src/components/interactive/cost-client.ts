export function mountCost(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="cost"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const readout = root.querySelector('[data-cost-readout]');
	const fields = [...root.querySelectorAll<HTMLInputElement>('input')];
	if (!readout) return;
	const num = (sel: string) => Number(root.querySelector<HTMLInputElement>(sel)?.value || 0);
	const paint = () => {
		const input = num('[data-cost-in]');
		const cached = Math.min(num('[data-cost-cached]'), input);
		const output = num('[data-cost-out]');
		const cost =
			((input - cached) * num('[data-cost-pin]') + cached * num('[data-cost-pcache]') + output * num('[data-cost-pout]')) /
			1_000_000;
		readout.textContent = `Estimated cost: ${cost.toFixed(6)} in the same currency as the prices. Cached tokens cannot exceed input tokens.`;
	};
	for (const field of fields) field.addEventListener('input', paint);
	paint();
}
