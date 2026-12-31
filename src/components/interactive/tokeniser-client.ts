// Toy rules that mimic common tokenisers: a single leading space stays with
// its word, digits group in threes, and only long words are cut.
function approximateTokens(text: string): string[] {
	const pieces = text.match(/ ?[A-Za-z]+|\d+| ?[^\sA-Za-z\d]+|\s+/g) ?? [];
	const tokens: string[] = [];
	for (const piece of pieces) {
		const size = /^\d+$/.test(piece) ? 3 : /^ ?[A-Za-z]{11,}$/.test(piece) ? 6 : piece.length;
		for (let i = 0; i < piece.length; i += size) tokens.push(piece.slice(i, i + size).replace(/ /g, '·'));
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
		list.replaceChildren();
		tokens.forEach((token, idx) => {
			const chip = document.createElement('span');
			chip.className = `tok-chip tok-${idx % 5}`;
			if (token.startsWith('·')) {
				const dot = document.createElement('span');
				dot.className = 'tok-space';
				dot.textContent = '·';
				chip.append(dot, document.createTextNode(token.slice(1)));
			} else {
				chip.textContent = token;
			}
			list.append(chip);
		});
	};
	input.addEventListener('input', paint);
	paint();
}
