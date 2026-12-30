type Option = { id: string; label: string; feedback: string; tone: 'good' | 'mixed' | 'poor' };

function mountOne(root: HTMLElement): void {
	if (root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const form = root.querySelector('form');
	const dataNode = root.querySelector('[data-scenario-data]');
	const feedback = root.querySelector<HTMLElement>('[data-scenario-feedback]');
	if (!form || !dataNode || !feedback) return;
	const data = JSON.parse(dataNode.textContent || '{}') as { id: string; options: Option[] };

	form.addEventListener('submit', (event) => {
		event.preventDefault();
		const picked = new FormData(form).get(data.id);
		const option = data.options.find((item) => item.id === picked);
		if (!option) return;
		feedback.hidden = false;
		feedback.dataset.tone = option.tone === 'good' ? 'ok' : 'bad';
		const label = option.tone === 'good' ? 'Strong choice. ' : option.tone === 'mixed' ? 'Partial choice. ' : 'Costly choice. ';
		feedback.replaceChildren();
		const strong = document.createElement('strong');
		strong.className = option.tone === 'good' ? 'ix-ok' : 'ix-bad';
		strong.textContent = label;
		feedback.append(strong, document.createTextNode(option.feedback));
	});
}

export function mountScenarios(): void {
	for (const root of document.querySelectorAll<HTMLElement>('[data-scenario]')) mountOne(root);
}
