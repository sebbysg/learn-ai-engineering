const VECTORS: Record<string, { label: string; vec: number[] }> = {
	river: { label: 'river bank', vec: [0.9, 0.1, 0.2] },
	money: { label: 'savings bank', vec: [0.2, 0.85, 0.15] },
	loan: { label: 'loan application', vec: [0.15, 0.7, 0.4] },
};

function dot(a: number[], b: number[]): number {
	return a.reduce((sum, value, i) => sum + value * b[i], 0);
}

function length(a: number[]): number {
	return Math.sqrt(dot(a, a));
}

export function mountEmbedding(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="embedding"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const a = root.querySelector<HTMLSelectElement>('[data-vec-a]');
	const b = root.querySelector<HTMLSelectElement>('[data-vec-b]');
	const readout = root.querySelector('[data-vec-readout]');
	const plot = root.querySelector<SVGSVGElement>('[data-vec-plot]');
	const cosVal = root.querySelector('[data-vec-cos]');
	const bar = root.querySelector<HTMLElement>('[data-vec-bar]');
	const angleText = root.querySelector('[data-vec-angle]');
	if (!a || !b || !readout) return;

	const paint = () => {
		const leftObj = VECTORS[a.value];
		const rightObj = VECTORS[b.value];
		const left = leftObj.vec;
		const right = rightObj.vec;
		const cosine = Math.min(1, Math.max(-1, dot(left, right) / (length(left) * length(right))));
		const deg = Math.round((Math.acos(cosine) * 180) / Math.PI);
		readout.textContent = `Cosine ${cosine.toFixed(2)}. Dot product ${dot(left, right).toFixed(2)}. A higher cosine means the toy vectors point in a more similar direction.`;
		if (cosVal) cosVal.textContent = cosine.toFixed(2);
		if (bar) bar.style.width = `${Math.max(0, Math.round(cosine * 100))}%`;
		if (angleText) angleText.textContent = `Angle between vectors: ~${deg}° (nature axis vs. finance axis).`;

		if (plot) {
			const ox = 36;
			const oy = 178;
			const scale = 152;
			const ax = ox + left[0] * scale;
			const ay = oy - left[1] * scale;
			const bx = ox + right[0] * scale;
			const by = oy - right[1] * scale;

			const angA = Math.atan2(oy - ay, ax - ox);
			const angB = Math.atan2(oy - by, bx - ox);
			const startAng = Math.min(angA, angB);
			const endAng = Math.max(angA, angB);
			const rArc = 42;
			const arcX1 = ox + Math.cos(startAng) * rArc;
			const arcY1 = oy - Math.sin(startAng) * rArc;
			const arcX2 = ox + Math.cos(endAng) * rArc;
			const arcY2 = oy - Math.sin(endAng) * rArc;
			const wedge =
				Math.abs(endAng - startAng) > 0.03
					? `<path d="M ${ox} ${oy} L ${arcX1.toFixed(1)} ${arcY1.toFixed(1)} A ${rArc} ${rArc} 0 0 0 ${arcX2.toFixed(1)} ${arcY2.toFixed(1)} Z" fill="var(--lae-warm)" opacity="0.22" />`
					: '';

			plot.innerHTML = `
				<defs>
					<marker id="vec-arrow-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
						<path d="M 0 1 L 8 5 L 0 9 z" fill="var(--sl-color-accent)" />
					</marker>
					<marker id="vec-arrow-b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
						<path d="M 0 1 L 8 5 L 0 9 z" fill="var(--lae-warm)" />
					</marker>
				</defs>
				<line x1="${ox}" y1="18" x2="${ox}" y2="${oy}" stroke="var(--sl-color-hairline-light)" stroke-width="1.2" />
				<line x1="${ox}" y1="${oy}" x2="236" y2="${oy}" stroke="var(--sl-color-hairline-light)" stroke-width="1.2" />
				<text x="234" y="196" text-anchor="end" fill="var(--sl-color-gray-2)" font-size="10" font-family="system-ui, sans-serif">water / nature →</text>
				<text x="${ox - 6}" y="22" text-anchor="start" fill="var(--sl-color-gray-2)" font-size="10" font-family="system-ui, sans-serif">↑ finance</text>
				${wedge}
				<line x1="${ox}" y1="${oy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="var(--sl-color-accent)" stroke-width="3" stroke-linecap="round" marker-end="url(#vec-arrow-a)" />
				<line x1="${ox}" y1="${oy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="var(--lae-warm)" stroke-width="3" stroke-linecap="round" marker-end="url(#vec-arrow-b)" />
				<text x="${Math.min(205, ax + 6).toFixed(1)}" y="${Math.max(28, ay - 6).toFixed(1)}" fill="var(--sl-color-accent)" font-size="10.5" font-weight="700" font-family="system-ui, sans-serif">${leftObj.label}</text>
				<text x="${Math.min(205, bx + 6).toFixed(1)}" y="${Math.min(170, by + 14).toFixed(1)}" fill="var(--lae-warm)" font-size="10.5" font-weight="700" font-family="system-ui, sans-serif">${rightObj.label}</text>
			`;
		}
	};
	a.addEventListener('change', paint);
	b.addEventListener('change', paint);
	paint();
}
