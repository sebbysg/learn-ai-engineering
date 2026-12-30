const STEPS = [
	'Think: the question needs the leave balance.',
	'Call tool: look up the signed-in employee record.',
	'Observe: the record says 12 days remain.',
	'Think: the handbook rule is still missing.',
	'Call tool: search the handbook for annual leave.',
	'Observe: the handbook says 18 days. The answer can now be written.',
];

export function mountLoop(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="agent-loop"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const budget = root.querySelector<HTMLInputElement>('[data-loop-budget]');
	const budgetValue = root.querySelector('[data-loop-budget-value]');
	const status = root.querySelector('[data-loop-status]');
	const log = root.querySelector('[data-loop-log]');
	const stepBtn = root.querySelector<HTMLButtonElement>('[data-loop-step]');
	const resetBtn = root.querySelector('[data-loop-reset]');
	if (!budget || !budgetValue || !status || !log || !stepBtn || !resetBtn) return;
	let used = 0;

	const paint = () => {
		const cap = Number(budget.value);
		budgetValue.textContent = String(cap);
		if (used === 0) status.textContent = 'No steps yet.';
		else if (used >= cap && used < STEPS.length) status.textContent = `Stopped: budget exhausted after ${used} steps. This run is not completed.`;
		else if (used >= STEPS.length) status.textContent = 'The loop finished within the budget.';
		else status.textContent = `Step ${used} of budget ${cap}.`;
		stepBtn.disabled = used >= cap || used >= STEPS.length;
	};

	stepBtn.addEventListener('click', () => {
		if (used >= Number(budget.value) || used >= STEPS.length) return;
		const item = document.createElement('li');
		item.textContent = STEPS[used];
		log.append(item);
		used += 1;
		paint();
	});
	resetBtn.addEventListener('click', () => {
		used = 0;
		log.replaceChildren();
		paint();
	});
	budget.addEventListener('input', () => {
		used = 0;
		log.replaceChildren();
		paint();
	});
	paint();
}
