function approximateTokens(text: string): string[] {
	const pieces = text.match(/\s+|[A-Za-z]+|\d+|[^\sA-Za-z\d]/g) ?? [];
	const tokens: string[] = [];
	for (const piece of pieces) {
		if (/^\s+$/.test(piece)) {
			tokens.push(piece.replace(/ /g, '·'));
			continue;
		}
		if (/^[A-Za-z]+$/.test(piece) && piece.length > 6) {
			for (let i = 0; i < piece.length; i += 4) tokens.push(piece.slice(i, i + 4));
			continue;
		}
		if (/^\d+$/.test(piece) && piece.length > 3) {
			for (let i = 0; i < piece.length; i += 3) tokens.push(piece.slice(i, i + 3));
			continue;
		}
		tokens.push(piece);
	}
	return tokens;
}

export function mountTokeniser(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="tokeniser"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const input = root.querySelector<HTMLInputElement>('[data-token-input]');
	const count = root.querySelector('[data-token-count]');
	const list = root.querySelector('[data-token-list]');
	if (!input || !count || !list) return;
	const paint = () => {
		const tokens = approximateTokens(input.value);
		count.textContent = `${tokens.length} approximate tokens. Spaces are shown as ·.`;
		list.textContent = tokens.map((token) => `[${token}]`).join(' ');
	};
	input.addEventListener('input', paint);
	paint();
}
