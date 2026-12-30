export function mountEval(): void {
	const root = document.querySelector<HTMLElement>('[data-explorable="eval"]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const readout = root.querySelector('[data-eval-readout]');
	if (!readout) return;
	const num = (sel: string) => Number(root.querySelector<HTMLInputElement>(sel)?.value || 0);
	const paint = () => {
		const passes = num('[data-eval-pass]');
		const fails = num('[data-eval-fail]');
		const total = passes + fails;
		const passRate = total === 0 ? 0 : passes / total;
		const agreedPass = Math.min(num('[data-eval-jp]'), passes);
		const agreedFail = Math.min(num('[data-eval-jf]'), fails);
		const agreement = total === 0 ? 0 : (agreedPass + agreedFail) / total;
		const failAgreement = fails === 0 ? 0 : agreedFail / fails;
		readout.textContent = `Golden-set pass rate ${passRate.toFixed(2)} (${passes} of ${total}). Judge agreement ${agreement.toFixed(2)}. Agreement on failed answers ${failAgreement.toFixed(2)}. Missed failures: ${fails - agreedFail}.`;
	};
	for (const input of root.querySelectorAll('input')) input.addEventListener('input', paint);
	paint();
}
