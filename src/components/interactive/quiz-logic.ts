import { normalizeAnswer } from './review-store';
import type { QuizQuestion } from './types';

export function isCorrect(question: QuizQuestion, given: string): boolean {
	return question.kind === 'choice'
		? given === question.answer
		: question.accept.some((answer) => normalizeAnswer(answer) === normalizeAnswer(given));
}

export function explanationFor(question: QuizQuestion, given: string, ok: boolean): string {
	if (question.kind === 'fill') return ok ? question.whyRight : question.whyWrong;
	const picked = question.choices.find((choice) => choice.id === given);
	const right = question.choices.find((choice) => choice.id === question.answer);
	if (ok) return right?.why ?? 'That matches the lesson.';
	const wrongWhy = picked?.why ?? 'That choice does not match the lesson.';
	return `${wrongWhy} The better answer is “${right?.text ?? question.answer}”. ${right?.why ?? ''}`.trim();
}
