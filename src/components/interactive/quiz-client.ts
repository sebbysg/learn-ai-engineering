import { normalizeAnswer, rememberMiss } from './review-store';
import { noteQuizResult } from './progress-client';
import type { LessonQuiz, QuizQuestion } from './types';

function el<K extends keyof HTMLElementTagNameMap>(
	tag: K,
	attrs: Record<string, string> = {},
	text?: string,
): HTMLElementTagNameMap[K] {
	const node = document.createElement(tag);
	for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
	if (text) node.textContent = text;
	return node;
}

function correctAnswer(question: QuizQuestion): { answer: string; answerLabel: string } {
	if (question.kind === 'choice') {
		const text = question.choices.find((choice) => choice.id === question.answer)?.text ?? question.answer;
		return { answer: question.answer, answerLabel: text };
	}
	return { answer: question.accept[0], answerLabel: question.accept[0] };
}

function explanationFor(question: QuizQuestion, given: string, ok: boolean): string {
	if (question.kind === 'fill') return ok ? question.whyRight : question.whyWrong;
	const picked = question.choices.find((choice) => choice.id === given);
	const right = question.choices.find((choice) => choice.id === question.answer);
	if (ok) return right?.why ?? 'That matches the lesson.';
	const wrongWhy = picked?.why ?? 'That choice does not match the lesson.';
	return `${wrongWhy} The better answer is “${right?.text ?? question.answer}”. ${right?.why ?? ''}`.trim();
}

function mountOne(root: HTMLElement): void {
	if (root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const dataNode = root.querySelector('[data-quiz-data]');
	const body = root.querySelector('[data-quiz-body]');
	const scoreNode = root.querySelector('[data-quiz-score]');
	if (!dataNode || !body || !scoreNode) return;
	const quiz = JSON.parse(dataNode.textContent || '{}') as LessonQuiz;
	let index = 0;
	let score = 0;
	let misses = 0;

	const render = () => {
		body.replaceChildren();
		if (index >= quiz.questions.length) {
			noteQuizResult(quiz.pageId, score, quiz.questions.length, quiz.title, quiz.href);
			const done = el('p', {}, `Score: ${score} / ${quiz.questions.length}.`);
			body.append(done);
			if (misses > 0) {
				const link = el('p');
				link.append('Missed questions are waiting on the ');
				const a = el('a', { href: '/review/' }, 'review page');
				link.append(a, '.');
				body.append(link);
			}
			scoreNode.textContent = '';
			return;
		}

		const question = quiz.questions[index];
		const form = el('form');
		const prompt = el('p', {}, `${index + 1}. ${question.prompt}`);
		form.append(prompt);

		if (question.kind === 'choice') {
			const group = el('fieldset');
			const legend = el('legend', {}, 'Choose one');
			group.append(legend);
			for (const choice of question.choices) {
				const label = el('label', { class: 'ix-choice' });
				const input = el('input', {
					type: 'radio',
					name: question.id,
					value: choice.id,
					required: 'true',
				});
				label.append(input, document.createTextNode(choice.text));
				group.append(label);
			}
			form.append(group);
		} else {
			const label = el('label', {}, 'Your answer');
			const input = el('input', {
				type: 'text',
				name: question.id,
				autocomplete: 'off',
				required: 'true',
			});
			label.append(input);
			form.append(label);
		}

		const check = el('button', { type: 'submit' }, 'Check answer');
		const feedback = el('div', { class: 'ix-feedback', hidden: 'true', 'aria-live': 'polite' });
		form.append(check, feedback);

		form.addEventListener('submit', (event) => {
			event.preventDefault();
			if (check.disabled) return;
			const data = new FormData(form);
			const given = String(data.get(question.id) ?? '');
			const ok =
				question.kind === 'choice'
					? given === question.answer
					: question.accept.some((answer) => normalizeAnswer(answer) === normalizeAnswer(given));
			if (ok) score += 1;
			else {
				misses += 1;
				const expected = correctAnswer(question);
				rememberMiss({
					id: question.id,
					pageId: quiz.pageId,
					href: quiz.href,
					lesson: quiz.title,
					prompt: question.prompt,
					kind: question.kind,
					choices: question.kind === 'choice' ? question.choices.map(({ id, text }) => ({ id, text })) : undefined,
					answer: expected.answer,
					answerLabel: expected.answerLabel,
					explanation: explanationFor(question, given, false),
				});
			}
			feedback.hidden = false;
			feedback.dataset.tone = ok ? 'ok' : 'bad';
			feedback.replaceChildren();
			const verdict = el('strong', { class: ok ? 'ix-ok' : 'ix-bad' }, ok ? 'Correct. ' : 'Not yet. ');
			feedback.append(verdict, document.createTextNode(explanationFor(question, given, ok)));
			check.disabled = true;
			for (const input of form.querySelectorAll('input')) input.disabled = true;
			const next = el('button', { type: 'button' }, index + 1 === quiz.questions.length ? 'See score' : 'Next question');
			next.addEventListener('click', () => {
				index += 1;
				render();
			});
			form.append(next);
			next.focus();
			scoreNode.textContent = `Answered ${index + 1} of ${quiz.questions.length}.`;
		});

		body.append(form);
	};

	render();
}

export function mountQuizzes(): void {
	for (const root of document.querySelectorAll<HTMLElement>('[data-quiz]')) mountOne(root);
}
