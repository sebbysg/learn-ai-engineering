import { expect, test } from '@playwright/test';

test('a lesson quiz scores every correct answer', async ({ page }) => {
	await page.goto('/02-python-git/python-essentials/');
	const quiz = JSON.parse((await page.locator('[data-quiz-data]').textContent()) || '{}') as {
		questions: { id: string; kind: string; answer?: string; accept?: string[] }[];
	};
	for (const question of quiz.questions) {
		if (question.kind === 'choice') {
			await page.locator(`input[name="${question.id}"][value="${question.answer}"]`).check();
		} else {
			await page.locator(`input[name="${question.id}"]`).fill(question.accept?.[0] ?? '');
		}
		await page.getByRole('button', { name: 'Check answer' }).click();
		await page.getByRole('button', { name: /Next question|See score/ }).click();
	}
	await expect(page.getByText(`Score: ${quiz.questions.length} / ${quiz.questions.length}.`)).toBeVisible();
});

test('an exam hides feedback until submit', async ({ page }) => {
	await page.goto('/reference/exam-foundations/');
	const exam = JSON.parse((await page.locator('[data-exam-data]').textContent()) || '{}') as {
		questions: { id: string; answer: string }[];
	};
	await page.locator('[data-exam-minutes]').selectOption('15');
	await page.getByRole('button', { name: 'Start exam' }).click();
	await expect(page.getByText('Correct:')).toHaveCount(0);
	const first = exam.questions[0];
	await page.locator(`input[name="${first.id}"][value="${first.answer}"]`).check();
	await page.getByRole('button', { name: 'Submit exam' }).click();
	await expect(page.getByText(/Score: \d+ \/ \d+\./)).toBeVisible();
	await expect(page.getByRole('heading', { name: 'By topic' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Explanations' })).toBeVisible();
});

test('progress and review stores persist', async ({ page }) => {
	await page.goto('/02-python-git/python-essentials/');
	await page.getByLabel('Mark this lesson done').check();
	const quiz = JSON.parse((await page.locator('[data-quiz-data]').textContent()) || '{}') as {
		questions: { id: string; kind: string; answer?: string; choices?: { id: string }[]; accept?: string[] }[];
	};
	const first = quiz.questions[0];
	if (first.kind === 'choice') {
		const wrong = first.choices?.find((choice) => choice.id !== first.answer)?.id ?? '';
		await page.locator(`input[name="${first.id}"][value="${wrong}"]`).check();
	} else {
		await page.locator(`input[name="${first.id}"]`).fill('definitely wrong');
	}
	await page.getByRole('button', { name: 'Check answer' }).click();

	await page.reload();
	await expect(page.getByLabel('Mark this lesson done')).toBeChecked();

	await page.goto('/review/');
	await expect(page.locator('[data-review-body]')).not.toContainText('Nothing is due');
	const reviewText = await page.locator('[data-review-body]').innerText();
	expect(reviewText.length).toBeGreaterThan(20);
	await page.reload();
	await expect(page.locator('[data-review-body]')).toContainText(reviewText.slice(0, 24));

	await page.goto('/');
	await expect(page.locator('[data-progress-summary]')).toContainText('1 of');
});
