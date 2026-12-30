export function mountSchema(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="schema"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const input = root.querySelector<HTMLTextAreaElement>('[data-schema-input]');
	const button = root.querySelector('[data-schema-check]');
	const result = root.querySelector('[data-schema-result]');
	if (!input || !button || !result) return;
	button.addEventListener('click', () => {
		try {
			const value = JSON.parse(input.value) as Record<string, unknown>;
			const problems: string[] = [];
			if (typeof value.name !== 'string' || value.name.trim() === '') problems.push('name must be a non-empty string');
			if (typeof value.amount !== 'number') problems.push('amount must be a number');
			if (!['approved', 'rejected', 'unclear'].includes(String(value.status))) {
				problems.push('status must be approved, rejected, or unclear');
			}
			result.textContent = problems.length
				? `Schema failed: ${problems.join('; ')}.`
				: 'Schema passed. A spending limit or a date rule would still need a separate code check.';
		} catch {
			result.textContent = 'That text is not valid JSON.';
		}
	});
}
