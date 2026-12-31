import { dueCards, exportStore, markReviewed, normalizeAnswer, resetStore, upcomingCount } from './review-store';
import { allQuizzes } from '../../data/quizzes';
import { explanationFor, isCorrect } from './quiz-logic';
import type { ReviewCard } from './types';

// Cards hold one answer. The quiz data holds every accepted answer, so use it
// when the question still exists. Exam questions fall back to the card.
const questions = new Map(allQuizzes().flatMap((quiz) => quiz.questions.map((question) => [question.id, question] as const)));

function mountOne(root: HTMLElement): void {
	if (root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const body = root.querySelector('[data-review-body]');
	const status = root.querySelector('[data-review-status]');
	const exportBtn = root.querySelector('[data-review-export]');
	const resetBtn = root.querySelector('[data-review-reset]');
	if (!body || !status || !exportBtn || !resetBtn) return;

	let queue: ReviewCard[] = [];
	let index = 0;

	const refreshStatus = () => {
		const due = dueCards().length;
		const later = upcomingCount();
		status.textContent = `${due} due now. ${later} scheduled for later.`;
	};

	const render = () => {
		body.replaceChildren();
		refreshStatus();
		if (queue.length === 0 || index >= queue.length) {
			const empty = document.createElement('p');
			empty.textContent =
				queue.length === 0
					? 'Nothing is due. Miss a quiz question on a lesson page and it will appear here.'
					: 'That is the due set for now.';
			body.append(empty);
			return;
		}
		const card = queue[index];
		const lesson = document.createElement('p');
		const link = document.createElement('a');
		link.href = card.href;
		link.textContent = card.lesson;
		lesson.append('From ', link);
		const prompt = document.createElement('p');
		prompt.textContent = card.prompt;
		const form = document.createElement('form');
		if (card.kind === 'choice' && card.choices) {
			const group = document.createElement('fieldset');
			const legend = document.createElement('legend');
			legend.textContent = 'Choose one';
			group.append(legend);
			for (const choice of card.choices) {
				const label = document.createElement('label');
				label.className = 'ix-choice';
				const input = document.createElement('input');
				input.type = 'radio';
				input.name = 'answer';
				input.value = choice.id;
				input.required = true;
				label.append(input, document.createTextNode(choice.text));
				group.append(label);
			}
			form.append(group);
		} else {
			const label = document.createElement('label');
			label.textContent = 'Your answer';
			const input = document.createElement('input');
			input.type = 'text';
			input.name = 'answer';
			input.autocomplete = 'off';
			input.required = true;
			label.append(input);
			form.append(label);
		}
		const check = document.createElement('button');
		check.type = 'submit';
		check.textContent = 'Check';
		const feedback = document.createElement('div');
		feedback.className = 'ix-feedback';
		feedback.hidden = true;
		feedback.setAttribute('aria-live', 'polite');
		form.append(check, feedback);
		form.addEventListener('submit', (event) => {
			event.preventDefault();
			if (check.disabled) return;
			const given = String(new FormData(form).get('answer') ?? '');
			const question = questions.get(card.id);
			const ok = question
				? isCorrect(question, given)
				: normalizeAnswer(given) === normalizeAnswer(card.answer);
			markReviewed(card.id, ok);
			feedback.hidden = false;
			feedback.dataset.tone = ok ? 'ok' : 'bad';
			feedback.replaceChildren();
			const verdict = document.createElement('strong');
			verdict.className = ok ? 'ix-ok' : 'ix-bad';
			verdict.textContent = ok ? 'Correct. ' : 'Not yet. ';
			feedback.append(
				verdict,
				document.createTextNode(
					question
						? explanationFor(question, given, ok)
						: `${ok ? '' : `Answer: ${card.answerLabel}. `}${card.explanation}`,
				),
			);
			check.disabled = true;
			for (const input of form.querySelectorAll('input')) input.disabled = true;
			const next = document.createElement('button');
			next.type = 'button';
			next.textContent = 'Next due question';
			next.addEventListener('click', () => {
				index += 1;
				render();
			});
			form.append(next);
			next.focus();
			refreshStatus();
		});
		body.append(lesson, prompt, form);
	};

	exportBtn.addEventListener('click', () => {
		const blob = new Blob([exportStore()], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'learn-ai-review.json';
		a.click();
		URL.revokeObjectURL(url);
	});

	resetBtn.addEventListener('click', () => {
		const ok = window.confirm('Reset every saved review question on this device?');
		if (!ok) return;
		resetStore();
		queue = [];
		index = 0;
		render();
	});

	queue = dueCards();
	render();
}

export function mountReview(): void {
	for (const root of document.querySelectorAll<HTMLElement>('[data-review]')) mountOne(root);
}
