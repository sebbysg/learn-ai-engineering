// One entry is one step: one model call, plus the tool it asked for.
const STEPS = [
	'Think: the question needs the leave balance. Call tool: look up the signed-in employee record. Observe: the record says 12 days remain.',
	'Think: the handbook rule is still missing. Call tool: search the handbook for annual leave. Observe: the handbook says 18 days a year.',
	'Think: both facts are here. No tool call, so this reply is the final answer.',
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
	const resetBtn = root.querySelector<HTMLButtonElement>('[data-loop-reset]');
	const svg = root.querySelector<SVGSVGElement>('[data-loop-svg]');
	const slots = root.querySelector<HTMLElement>('[data-loop-slots]');
	if (!budget || !budgetValue || !status || !log || !stepBtn || !resetBtn) return;
	let used = 0;

	const paint = () => {
		const cap = Number(budget.value);
		budgetValue.textContent = String(cap);
		const finished = used >= STEPS.length;
		const exhausted = used >= cap && !finished;

		if (used === 0) status.textContent = 'No steps yet.';
		else if (exhausted) status.textContent = `Stopped: budget exhausted after ${used} steps. This run is not completed.`;
		else if (finished) status.textContent = 'The model answered without asking for a tool, so the loop finished within the budget.';
		else status.textContent = `Step ${used} of budget ${cap}.`;
		stepBtn.disabled = used >= cap || used >= STEPS.length;

		if (slots) {
			slots.replaceChildren();
			for (let i = 0; i < cap; i += 1) {
				const slot = document.createElement('span');
				slot.className = 'budget-slot';
				if (i < used) slot.dataset.state = finished ? 'ok' : exhausted ? 'capped' : 'used';
				slots.append(slot);
			}
		}

		if (svg) {
			const activeTool = used > 0 && !finished;
			const nodeStyle = (active: boolean, tone = 'var(--sl-color-accent)') =>
				active
					? `fill="var(--sl-color-accent-low)" stroke="${tone}" stroke-width="2.4"`
					: `fill="var(--sl-color-bg-nav)" stroke="var(--sl-color-hairline-light)" stroke-width="1.3"`;
			const finishStyle = finished
				? `fill="var(--ix-ok-bg)" stroke="var(--ix-ok)" stroke-width="2.4"`
				: exhausted
					? `fill="var(--ix-bad-bg)" stroke="var(--ix-bad)" stroke-width="2.4"`
					: `fill="var(--sl-color-bg-nav)" stroke="var(--sl-color-hairline-light)" stroke-width="1.3"`;
			const finishLabel = finished ? 'Done ✓' : exhausted ? 'Stopped ✕' : 'Final Answer';

			svg.innerHTML = `
				<defs>
					<marker id="loop-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
						<path d="M 0 1 L 8 5 L 0 9 z" fill="var(--sl-color-accent)" />
					</marker>
				</defs>
				<!-- Forward arrows -->
				<line x1="112" y1="46" x2="152" y2="46" stroke="${activeTool ? 'var(--sl-color-accent)' : 'var(--sl-color-hairline-light)'}" stroke-width="2" marker-end="url(#loop-arr)" />
				<line x1="252" y1="46" x2="292" y2="46" stroke="${activeTool ? 'var(--sl-color-accent)' : 'var(--sl-color-hairline-light)'}" stroke-width="2" marker-end="url(#loop-arr)" />
				<!-- Return loop from Observe back to Think -->
				<path d="M 340 70 C 340 108, 66 108, 66 72" fill="none" stroke="${activeTool ? 'var(--lae-warm)' : 'var(--sl-color-hairline-light)'}" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#loop-arr)" />
				<text x="204" y="114" text-anchor="middle" fill="var(--sl-color-gray-2)" font-size="10" font-family="system-ui, sans-serif">${activeTool ? `Looping back (step ${used}/${cap})` : 'Loop repeats until no tool is needed or budget hits 0'}</text>
				<!-- Exit branch to Final Answer -->
				<line x1="388" y1="46" x2="416" y2="46" stroke="${finished ? 'var(--ix-ok)' : exhausted ? 'var(--ix-bad)' : 'var(--sl-color-hairline-light)'}" stroke-width="2" />

				<g transform="translate(20 22)">
					<rect width="92" height="48" rx="10" ${nodeStyle(used > 0 && !exhausted)} />
					<text x="46" y="22" text-anchor="middle" fill="var(--sl-color-white)" font-size="12" font-weight="700" font-family="system-ui, sans-serif">1. Think</text>
					<text x="46" y="37" text-anchor="middle" fill="var(--sl-color-gray-2)" font-size="9.5" font-family="system-ui, sans-serif">Model call</text>
				</g>
				<g transform="translate(158 22)">
					<rect width="94" height="48" rx="10" ${nodeStyle(activeTool, 'var(--lae-warm)')} />
					<text x="47" y="22" text-anchor="middle" fill="var(--sl-color-white)" font-size="12" font-weight="700" font-family="system-ui, sans-serif">2. Tool</text>
					<text x="47" y="37" text-anchor="middle" fill="var(--sl-color-gray-2)" font-size="9.5" font-family="system-ui, sans-serif">${used === 1 ? 'employee DB' : used === 2 ? 'handbook' : 'optional'}</text>
				</g>
				<g transform="translate(296 22)">
					<rect width="92" height="48" rx="10" ${nodeStyle(activeTool)} />
					<text x="46" y="22" text-anchor="middle" fill="var(--sl-color-white)" font-size="12" font-weight="700" font-family="system-ui, sans-serif">3. Observe</text>
					<text x="46" y="37" text-anchor="middle" fill="var(--sl-color-gray-2)" font-size="9.5" font-family="system-ui, sans-serif">Tool result</text>
				</g>
				<g transform="translate(418 22)">
					<rect width="92" height="48" rx="10" ${finishStyle} />
					<text x="46" y="29" text-anchor="middle" fill="var(--sl-color-white)" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">${finishLabel}</text>
				</g>
			`;
		}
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
