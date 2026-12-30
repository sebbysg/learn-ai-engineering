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
	const stepBtn = root.querySelector('[data-gd-step]');
	const resetBtn = root.querySelector('[data-gd-reset]');
	if (!slider || !lrValue || !plot || !readout || !stepBtn || !resetBtn) return;

	let w = START;

	const paint = () => {
		const lr = Number(slider.value);
		lrValue.textContent = lr.toFixed(2);
		const current = loss(w);
		const status =
			current > 80 ? 'The loss is blowing up. The step is overshooting.' : current < 0.2 ? 'The weight is close to the value that predicts 10.' : 'The loss is still moving.';
		readout.textContent = `w = ${w.toFixed(2)}. Prediction = ${(w * X).toFixed(2)}. Loss = ${current.toFixed(2)}. ${status}`;

		const width = 320;
		const height = 160;
		const wMin = -1;
		const wMax = 12;
		const lMax = 180;
		const xOf = (weight: number) => ((weight - wMin) / (wMax - wMin)) * (width - 16) + 8;
		const yOf = (value: number) => height - 10 - (Math.min(value, lMax) / lMax) * (height - 20);
		let d = '';
		for (let i = 0; i <= 80; i += 1) {
			const weight = wMin + ((wMax - wMin) * i) / 80;
			d += `${i === 0 ? 'M' : 'L'}${xOf(weight).toFixed(1)},${yOf(loss(weight)).toFixed(1)} `;
		}
		const cx = xOf(Math.max(wMin, Math.min(wMax, w)));
		const cy = yOf(loss(w));
		plot.innerHTML = `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2"></path><circle cx="${cx}" cy="${cy}" r="5" fill="currentColor"></circle>`;
	};

	slider.addEventListener('input', paint);
	stepBtn.addEventListener('click', () => {
		const lr = Number(slider.value);
		w = w - lr * grad(w);
		paint();
	});
	resetBtn.addEventListener('click', () => {
		w = START;
		paint();
	});
	paint();
}
