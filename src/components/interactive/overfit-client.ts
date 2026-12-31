type Point = { x: number; y: number };

const truth = (x: number) => 0.25 + 0.55 * Math.sin(Math.PI * x);

const TRAIN: Point[] = [0.08, 0.2, 0.32, 0.44, 0.56, 0.68, 0.8, 0.92].map((x, i) => ({
	x,
	y: truth(x) + [0.28, -0.22, 0.31, -0.26, 0.24, -0.3, 0.27, -0.21][i],
}));

const VALID: Point[] = [0.12, 0.26, 0.4, 0.54, 0.68, 0.82, 0.9].map((x, i) => ({
	x,
	y: truth(x) + [-0.24, 0.27, 0.22, -0.28, 0.25, -0.23, 0.26][i],
}));

function fit(points: Point[], degree: number): number[] {
	const n = degree + 1;
	const ata = Array.from({ length: n }, () => Array(n).fill(0));
	const aty = Array(n).fill(0);
	for (const point of points) {
		const powers = Array.from({ length: n }, (_, i) => point.x ** i);
		for (let i = 0; i < n; i += 1) {
			aty[i] += powers[i] * point.y;
			for (let j = 0; j < n; j += 1) ata[i][j] += powers[i] * powers[j];
		}
	}
	return solve(ata, aty);
}

function solve(matrix: number[][], vector: number[]): number[] {
	const n = vector.length;
	const a = matrix.map((row, i) => [...row, vector[i]]);
	for (let col = 0; col < n; col += 1) {
		let pivot = col;
		for (let row = col + 1; row < n; row += 1) {
			if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
		}
		[a[col], a[pivot]] = [a[pivot], a[col]];
		const div = a[col][col] || 1e-12;
		for (let j = col; j <= n; j += 1) a[col][j] /= div;
		for (let row = 0; row < n; row += 1) {
			if (row === col) continue;
			const factor = a[row][col];
			for (let j = col; j <= n; j += 1) a[row][j] -= factor * a[col][j];
		}
	}
	return a.map((row) => row[n]);
}

function predict(coef: number[], x: number): number {
	return coef.reduce((sum, c, i) => sum + c * x ** i, 0);
}

function mse(coef: number[], points: Point[]): number {
	const total = points.reduce((sum, point) => sum + (predict(coef, point.x) - point.y) ** 2, 0);
	return total / points.length;
}

export function mountOverfit(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="overfit"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const slider = root.querySelector<HTMLInputElement>('[data-degree]');
	const degreeValue = root.querySelector('[data-degree-value]');
	const plot = root.querySelector<SVGSVGElement>('[data-fit-plot]');
	const readout = root.querySelector('[data-fit-readout]');
	const barTrain = root.querySelector<HTMLElement>('[data-bar-train]');
	const barValid = root.querySelector<HTMLElement>('[data-bar-valid]');
	const valTrain = root.querySelector('[data-val-train]');
	const valValid = root.querySelector('[data-val-valid]');
	if (!slider || !degreeValue || !plot || !readout) return;

	const validAt = (degree: number) => mse(fit(TRAIN, degree), VALID);
	let best = Number(slider.min);
	for (let d = best + 1; d <= Number(slider.max); d += 1) if (validAt(d) < validAt(best)) best = d;

	const paint = () => {
		const degree = Number(slider.value);
		degreeValue.textContent = String(degree);
		const coef = fit(TRAIN, degree);
		const train = mse(coef, TRAIN);
		const valid = mse(coef, VALID);
		const note =
			degree < best
				? 'Validation error can still fall. The curve is too simple.'
				: degree === best
					? 'This degree has the lowest validation error.'
					: `Validation error is higher than at degree ${best}, although training error is no worse. The curve is fitting noise.`;
		readout.textContent = `Training MSE ${train.toFixed(3)}. Validation MSE ${valid.toFixed(3)}. ${note}`;

		const maxBar = 0.28;
		if (barTrain) barTrain.style.width = `${Math.min(100, Math.round((train / maxBar) * 100))}%`;
		if (barValid) barValid.style.width = `${Math.min(100, Math.round((valid / maxBar) * 100))}%`;
		if (valTrain) valTrain.textContent = train.toFixed(3);
		if (valValid) valValid.textContent = valid.toFixed(3);

		const width = 460;
		const height = 190;
		const padL = 24;
		const padR = 18;
		const padT = 26;
		const padB = 20;
		const yMin = -0.15;
		const yMax = 1.25;
		const xOf = (x: number) => padL + x * (width - padL - padR);
		const yOf = (y: number) => {
			const clamped = Math.max(yMin - 0.1, Math.min(yMax + 0.1, y));
			return height - padB - ((clamped - yMin) / (yMax - yMin)) * (height - padT - padB);
		};

		let dFit = '';
		let dTrue = '';
		for (let i = 0; i <= 80; i += 1) {
			const x = i / 80;
			dFit += `${i === 0 ? 'M' : 'L'}${xOf(x).toFixed(1)},${yOf(predict(coef, x)).toFixed(1)} `;
			dTrue += `${i === 0 ? 'M' : 'L'}${xOf(x).toFixed(1)},${yOf(truth(x)).toFixed(1)} `;
		}

		const trainDots = TRAIN.map(
			(p) => `<circle cx="${xOf(p.x).toFixed(1)}" cy="${yOf(p.y).toFixed(1)}" r="4.5" fill="var(--sl-color-accent)" stroke="var(--sl-color-black)" stroke-width="1.5"></circle>`,
		).join('');
		const validDots = VALID.map(
			(p) => `<circle cx="${xOf(p.x).toFixed(1)}" cy="${yOf(p.y).toFixed(1)}" r="4.5" fill="var(--sl-color-black)" stroke="var(--lae-warm)" stroke-width="2.2"></circle>`,
		).join('');

		plot.innerHTML = `
			<g font-size="10.5" font-family="system-ui, sans-serif">
				<circle cx="30" cy="12" r="4" fill="var(--sl-color-accent)" />
				<text x="39" y="15.5" fill="var(--sl-color-gray-2)">Train points</text>
				<circle cx="122" cy="12" r="4" fill="var(--sl-color-black)" stroke="var(--lae-warm)" stroke-width="2" />
				<text x="131" y="15.5" fill="var(--sl-color-gray-2)">Validation points</text>
				<line x1="242" y1="12" x2="262" y2="12" stroke="var(--sl-color-gray-3)" stroke-width="1.8" stroke-dasharray="4 3" />
				<text x="268" y="15.5" fill="var(--sl-color-gray-2)">True curve</text>
			</g>
			<line x1="${padL}" y1="${height - padB}" x2="${width - padR}" y2="${height - padB}" stroke="var(--sl-color-hairline-light)" stroke-width="1.1" />
			<path d="${dTrue}" fill="none" stroke="var(--sl-color-gray-3)" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.65"></path>
			<path d="${dFit}" fill="none" stroke="var(--sl-color-accent)" stroke-width="2.5" stroke-linecap="round"></path>
			${validDots}
			${trainDots}
		`;
	};

	slider.addEventListener('input', paint);
	paint();
}
