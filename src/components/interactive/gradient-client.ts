const X = 2;
const Y = 10;
const START = 3;

function loss(w: number): number {
	const err = w * X - Y;
	return err * err;
}

function grad(w: number): number {
	return 2 * (w * X - Y) * X;
}

export function mountGradient(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="gradient"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const slider = root.querySelector<HTMLInputElement>('[data-lr]');
	const lrValue = root.querySelector('[data-lr-value]');
	const plot = root.querySelector<SVGSVGElement>('[data-gd-plot]');
	const readout = root.querySelector('[data-gd-readout]');
	const stepBtn = root.querySelector<HTMLButtonElement>('[data-gd-step]');
	const playBtn = root.querySelector<HTMLButtonElement>('[data-gd-play]');
	const resetBtn = root.querySelector<HTMLButtonElement>('[data-gd-reset]');
	if (!slider || !lrValue || !plot || !readout || !stepBtn || !resetBtn) return;

	let w = START;
	let history: number[] = [START];
	let timer: number | null = null;

	const stopPlay = () => {
		if (timer !== null) {
			window.clearInterval(timer);
			timer = null;
		}
		if (playBtn) playBtn.textContent = 'Play';
	};

	const paint = () => {
		const lr = Number(slider.value);
		lrValue.textContent = lr.toFixed(2);
		const current = loss(w);
		const status =
			current > 80
				? 'The loss is blowing up. The step is overshooting.'
				: current < 0.2
					? 'The weight is close to the value that predicts 10.'
					: 'The loss is still moving.';
		readout.textContent = `w = ${w.toFixed(2)}. Prediction = ${(w * X).toFixed(2)}. Loss = ${current.toFixed(2)}. ${status}`;

		const width = 460;
		const height = 190;
		const padL = 36;
		const padR = 18;
		const padT = 18;
		const padB = 28;
		const wMin = -1;
		const wMax = 11;
		const lMax = 160;
		const xOf = (weight: number) => padL + ((weight - wMin) / (wMax - wMin)) * (width - padL - padR);
		const yOf = (value: number) => height - padB - (Math.min(value, lMax) / lMax) * (height - padT - padB);

		let d = '';
		for (let i = 0; i <= 90; i += 1) {
			const weight = wMin + ((wMax - wMin) * i) / 90;
			d += `${i === 0 ? 'M' : 'L'}${xOf(weight).toFixed(1)},${yOf(loss(weight)).toFixed(1)} `;
		}

		const clampedW = Math.max(wMin, Math.min(wMax, w));
		const cx = xOf(clampedW);
		const cy = yOf(loss(w));
		const targetX = xOf(5);
		const targetY = yOf(0);

		const trailPoints = history.slice(-10).map((val) => {
			const tx = xOf(Math.max(wMin, Math.min(wMax, val)));
			const ty = yOf(loss(val));
			return { tx, ty };
		});
		const trailPath =
			trailPoints.length > 1
				? `<path d="${trailPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.tx.toFixed(1)},${p.ty.toFixed(1)}`).join(' ')}" fill="none" stroke="var(--lae-warm)" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.75" />`
				: '';
		const trailDots = trailPoints
			.slice(0, -1)
			.map((p, i, arr) => `<circle cx="${p.tx.toFixed(1)}" cy="${p.ty.toFixed(1)}" r="3.2" fill="var(--lae-warm)" opacity="${(0.25 + (0.55 * (i + 1)) / arr.length).toFixed(2)}" />`)
			.join('');

		const nextW = Math.max(wMin, Math.min(wMax, w - lr * grad(w)));
		const nextArrow =
			Math.abs(nextW - clampedW) > 0.08
				? `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${xOf(nextW).toFixed(1)}" y2="${yOf(loss(w - lr * grad(w))).toFixed(1)}" stroke="var(--sl-color-accent)" stroke-width="1.8" stroke-dasharray="3 3" opacity="0.7" />`
				: '';

		plot.innerHTML = `
			<line x1="${padL}" y1="${height - padB}" x2="${width - padR}" y2="${height - padB}" stroke="var(--sl-color-hairline-light)" stroke-width="1.2" />
			<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${height - padB}" stroke="var(--sl-color-hairline-light)" stroke-width="1.2" />
			<line x1="${targetX.toFixed(1)}" y1="${padT}" x2="${targetX.toFixed(1)}" y2="${height - padB}" stroke="var(--sl-color-accent)" stroke-width="1" stroke-dasharray="3 4" opacity="0.55" />
			<text x="${targetX.toFixed(1)}" y="${height - 10}" text-anchor="middle" fill="var(--sl-color-accent)" font-size="10.5" font-weight="700" font-family="ui-monospace, monospace">w* = 5</text>
			<text x="${padL}" y="${height - 10}" fill="var(--sl-color-gray-2)" font-size="10" font-family="ui-monospace, monospace">-1</text>
			<text x="${width - padR}" y="${height - 10}" text-anchor="end" fill="var(--sl-color-gray-2)" font-size="10" font-family="ui-monospace, monospace">11</text>
			<text x="${padL - 6}" y="${padT + 4}" text-anchor="end" fill="var(--sl-color-gray-2)" font-size="10" font-family="ui-monospace, monospace">Loss</text>
			<path d="${d}" fill="none" stroke="var(--sl-color-accent)" stroke-width="2.5" stroke-linecap="round"></path>
			<circle cx="${targetX.toFixed(1)}" cy="${targetY.toFixed(1)}" r="4.5" fill="var(--sl-color-accent)" opacity="0.45"></circle>
			${trailPath}
			${trailDots}
			${nextArrow}
			<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7" fill="var(--lae-warm)" stroke="var(--sl-color-black)" stroke-width="2"></circle>
		`;
	};

	const takeStep = () => {
		const lr = Number(slider.value);
		w = w - lr * grad(w);
		history.push(w);
		paint();
		if (loss(w) < 0.01 || loss(w) > 10000 || history.length > 35) stopPlay();
	};

	slider.addEventListener('input', paint);
	stepBtn.addEventListener('click', takeStep);
	playBtn?.addEventListener('click', () => {
		if (timer !== null) {
			stopPlay();
		} else {
			playBtn.textContent = 'Pause';
			takeStep();
			timer = window.setInterval(takeStep, 450);
		}
	});
	resetBtn.addEventListener('click', () => {
		stopPlay();
		w = START;
		history = [START];
		paint();
	});
	paint();
}
