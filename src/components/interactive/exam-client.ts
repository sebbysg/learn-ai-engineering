import { rememberMiss } from './review-store';
import type { Exam, ExamQuestion } from './exam-types';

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

function formatTime(ms: number): string {
	const total = Math.max(0, Math.ceil(ms / 1000));
	const minutes = Math.floor(total / 60);
	const seconds = total % 60;
	return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function mountOne(root: HTMLElement): void {
	if (root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const dataNode = root.querySelector('[data-exam-data]');
	const body = root.querySelector<HTMLElement>('[data-exam-body]');
	const clock = root.querySelector<HTMLElement>('[data-exam-clock]');
	const start = root.querySelector<HTMLButtonElement>('[data-exam-start]');
	const minutesSelect = root.querySelector<HTMLSelectElement>('[data-exam-minutes]');
	if (!dataNode || !body || !clock || !start || !minutesSelect) return;
	const announcer = root.querySelector('[data-exam-announce]');
	const announce = (message: string) => {
		if (announcer) announcer.textContent = message;
	};
	const exam = JSON.parse(dataNode.textContent || '{}') as Exam;
	let answers: Record<string, string> = {};
	let timer: number | undefined;
	let endsAt = 0;
	let submitted = false;
	let warnings: number[] = [];

	const stopTimer = () => {
		if (timer) window.clearInterval(timer);
		timer = undefined;
	};

	const submit = () => {
		if (submitted) return;
		submitted = true;
		stopTimer();
		clock.textContent = 'Submitted.';
		let score = 0;
		const byTopic = new Map<string, { right: number; total: number }>();
		body.replaceChildren();
		const heading = el('h2', { tabindex: '-1' }, 'Results');
		body.append(heading);
		start.disabled = false;
		start.textContent = 'Start again';
		minutesSelect.disabled = false;

		for (const question of exam.questions) {
			const given = answers[question.id] ?? '';
			const ok = given === question.answer;
			if (ok) score += 1;
			const bucket = byTopic.get(question.topic) ?? { right: 0, total: 0 };
			bucket.total += 1;
			if (ok) bucket.right += 1;
			byTopic.set(question.topic, bucket);
			if (!ok) {
				const right = question.choices.find((choice) => choice.id === question.answer);
				rememberMiss({
					id: question.id,
					pageId: exam.id,
					href: window.location.pathname,
					lesson: exam.title,
					prompt: question.prompt,
					kind: 'choice',
					choices: question.choices,
					answer: question.answer,
					answerLabel: right?.text ?? question.answer,
					explanation: question.explanation,
				});
			}
		}

		body.append(el('p', {}, `Score: ${score} / ${exam.questions.length}.`));
		heading.focus();
		announce(`Exam submitted. Score ${score} out of ${exam.questions.length}.`);
		const breakdown = el('div');
		breakdown.append(el('h3', {}, 'By topic'));
		for (const [topic, bucket] of byTopic) {
			breakdown.append(el('p', {}, `${topic}: ${bucket.right} / ${bucket.total}`));
		}
		body.append(breakdown);

		const review = el('h3', {}, 'Explanations');
		body.append(review);
		exam.questions.forEach((question, index) => {
			body.append(renderReview(question, answers[question.id] ?? '', index));
		});
		if (score < exam.questions.length) {
			const link = el('p');
			link.append('Missed questions are waiting on the ');
			link.append(el('a', { href: '/review/' }, 'review page'));
			link.append('.');
			body.append(link);
		}
	};

	const tick = () => {
		const left = endsAt - Date.now();
		clock.textContent = `Time left: ${formatTime(left)}`;
		// The visible clock is silent. Screen readers hear only these marks.
		if (warnings.length > 0 && left <= warnings[0] * 60 * 1000) {
			const mark = warnings.shift();
			announce(`${mark} minute${mark === 1 ? '' : 's'} left.`);
		}
		if (left <= 0) submit();
	};

	start.addEventListener('click', () => {
		submitted = false;
		answers = {};
		const minutes = Number(minutesSelect.value) || exam.minutes;
		endsAt = Date.now() + minutes * 60 * 1000;
		warnings = [10, 5, 1].filter((mark) => mark < minutes);
		announce(`Exam started. ${minutes} minutes.`);
		start.disabled = true;
		minutesSelect.disabled = true;
		renderQuestions();
		tick();
		timer = window.setInterval(tick, 250);
	});

	function renderQuestions(): void {
		body.replaceChildren();
		exam.questions.forEach((question, index) => {
			const card = el('fieldset', { class: 'exam-card' });
			card.append(el('legend', {}, `${index + 1}. ${question.prompt}`));
			card.append(el('p', { class: 'ix-muted' }, question.topic));
			for (const choice of question.choices) {
				const label = el('label', { class: 'ix-choice' });
				const input = el('input', {
					type: 'radio',
					name: question.id,
					value: choice.id,
				});
				input.addEventListener('change', () => {
					answers[question.id] = choice.id;
				});
				label.append(input, document.createTextNode(choice.text));
				card.append(label);
			}
			body.append(card);
		});
		const submitButton = el('button', { type: 'button' }, 'Submit exam');
		submitButton.addEventListener('click', submit);
		body.append(submitButton);
	}
}

function renderReview(question: ExamQuestion, given: string, index: number): HTMLElement {
	const ok = given === question.answer;
	const wrap = el('article', { class: 'exam-review' });
	wrap.dataset.tone = ok ? 'ok' : 'bad';
	wrap.append(el('p', {}, `${index + 1}. ${question.prompt}`));
	const picked = question.choices.find((choice) => choice.id === given)?.text ?? 'No answer';
	const right = question.choices.find((choice) => choice.id === question.answer)?.text ?? question.answer;
	wrap.append(el('p', {}, ok ? `Correct: ${right}` : `Your answer: ${picked}. Correct answer: ${right}.`));
	wrap.append(el('p', {}, question.explanation));
	return wrap;
}

export function mountExams(): void {
	for (const root of document.querySelectorAll<HTMLElement>('[data-exam]')) mountOne(root);
}
