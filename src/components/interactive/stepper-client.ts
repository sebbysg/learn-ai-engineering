function mountOne(root: HTMLElement): void {
	if (root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const panels = [...root.querySelectorAll<HTMLElement>('[data-step-panel]')];
	const pills = [...root.querySelectorAll<HTMLElement>('[data-step-pill]')];
	const back = root.querySelector<HTMLButtonElement>('[data-step-back]');
	const next = root.querySelector<HTMLButtonElement>('[data-step-next]');
	const status = root.querySelector('[data-step-status]');
	const visual = root.querySelector<HTMLElement>('[data-step-visual]');
	if (!back || !next || panels.length === 0) return;
	let index = 0;

	const show = () => {
		panels.forEach((panel, i) => {
			panel.hidden = i !== index;
		});
		pills.forEach((pill, i) => {
			pill.dataset.on = i === index ? 'true' : 'false';
		});
		if (visual) visual.dataset.step = String(index);
		back.disabled = index === 0;
		next.disabled = index === panels.length - 1;
		if (status) status.textContent = `Step ${index + 1} of ${panels.length}.`;
		root.dispatchEvent(new CustomEvent('stepper-change', { detail: { index } }));
	};

	back.addEventListener('click', () => {
		index = Math.max(0, index - 1);
		show();
	});
	next.addEventListener('click', () => {
		index = Math.min(panels.length - 1, index + 1);
		show();
	});
	pills.forEach((pill, i) => {
		pill.addEventListener('click', () => {
			index = i;
			show();
		});
	});
	root.addEventListener('keydown', (event) => {
		if (event.key === 'ArrowRight') next.click();
		if (event.key === 'ArrowLeft') back.click();
	});
	show();
}

export function mountSteppers(): void {
	for (const root of document.querySelectorAll<HTMLElement>('[data-stepper]')) mountOne(root);
}
