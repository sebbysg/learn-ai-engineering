import { normalizeAnswer } from './review-store';

type Drill = {
	id: string;
	situation: string;
	mode: 'type' | 'pick';
	accept: string[];
	choices?: string[];
	hint: string;
	explain: string;
};

function mountOne(root: HTMLElement): void {
	if (root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const body = root.querySelector('[data-drill-body]');
	const status = root.querySelector('[data-drill-status]');
	const dataNode = root.querySelector('[data-drill-data]');
	if (!body || !dataNode) return;
	const drills = JSON.parse(dataNode.textContent || '[]') as Drill[];
	let index = 0;
	let score = 0;

	const render = () => {
		body.replaceChildren();
		if (index >= drills.length) {
			const done = document.createElement('p');
			done.textContent = `Drill score: ${score} / ${drills.length}.`;
			body.append(done);
			if (status) status.textContent = '';
			return;
		}
		const drill = drills[index];
		const form = document.createElement('form');
		const situation = document.createElement('p');
		situation.textContent = `${index + 1}. ${drill.situation}`;
		form.append(situation);

		if (drill.mode === 'pick' && drill.choices) {
			const group = document.createElement('fieldset');
			const legend = document.createElement('legend');
			legend.textContent = 'Pick the command';
			group.append(legend);
			for (const choice of drill.choices) {
				const label = document.createElement('label');
				label.className = 'ix-choice';
				const input = document.createElement('input');
				input.type = 'radio';
				input.name = drill.id;
				input.value = choice;
				input.required = true;
				label.append(input, document.createTextNode(choice));
				group.append(label);
			}
			form.append(group);
		} else {
			const label = document.createElement('label');
			label.textContent = 'Command';
			const input = document.createElement('input');
			input.type = 'text';
			input.name = drill.id;
			input.autocomplete = 'off';
			input.spellcheck = false;
			input.required = true;
			label.append(input);
			form.append(label);
		}

		const hint = document.createElement('p');
		hint.className = 'ix-help';
		hint.textContent = `Hint: ${drill.hint}`;
		const check = document.createElement('button');
		check.type = 'submit';
		check.textContent = 'Check command';
		const feedback = document.createElement('div');
		feedback.className = 'ix-feedback';
		feedback.hidden = true;
		feedback.setAttribute('aria-live', 'polite');
		form.append(hint, check, feedback);

		form.addEventListener('submit', (event) => {
			event.preventDefault();
			if (check.disabled) return;
			const given = String(new FormData(form).get(drill.id) ?? '');
			const ok = drill.accept.some((answer) => normalizeAnswer(answer) === normalizeAnswer(given));
			if (ok) score += 1;
			feedback.hidden = false;
			feedback.dataset.tone = ok ? 'ok' : 'bad';
			feedback.replaceChildren();
			const verdict = document.createElement('strong');
			verdict.className = ok ? 'ix-ok' : 'ix-bad';
			verdict.textContent = ok ? 'That command fits. ' : 'Not that command. ';
			const expected = ok ? '' : ` A fitting command is ${drill.accept[0]}. `;
			feedback.append(verdict, document.createTextNode(expected + drill.explain));
			check.disabled = true;
			for (const input of form.querySelectorAll('input')) input.disabled = true;
			if (!ok) {
				const retry = document.createElement('button');
				retry.type = 'button';
				retry.textContent = 'Try again';
				retry.addEventListener('click', () => render());
				form.append(retry);
				retry.focus();
			}
			const next = document.createElement('button');
			next.type = 'button';
			next.textContent = index + 1 === drills.length ? 'See drill score' : 'Next drill';
			next.addEventListener('click', () => {
				index += 1;
				render();
			});
			form.append(next);
			if (ok) next.focus();
			if (status) status.textContent = `Drill ${index + 1} of ${drills.length}.`;
		});

		body.append(form);
	};

	render();
}

export function mountDrills(): void {
	for (const root of document.querySelectorAll<HTMLElement>('[data-drill]')) mountOne(root);
}
