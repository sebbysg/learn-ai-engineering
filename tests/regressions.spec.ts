import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

const REVIEW_KEY = 'learn-ai-engineering:review:v1';

async function missStagedDiffQuestion(page: Page) {
	await page.goto('/02-python-git/git-history/');
	const quiz = page.locator('[data-quiz]');
	await quiz.locator('input[value="c"]').check();
	await quiz.getByRole('button', { name: 'Check answer' }).click();
	await quiz.getByRole('button', { name: 'Next question' }).click();
	await quiz.locator('input[type="text"]').fill('wrong on purpose');
	await quiz.getByRole('button', { name: 'Check answer' }).click();
}

test('review accepts every answer the quiz accepts', async ({ page }) => {
	await missStagedDiffQuestion(page);
	await page.goto('/review/');
	const review = page.locator('[data-review]');
	await review.locator('input[type="text"]').fill('git diff --cached');
	await review.getByRole('button', { name: 'Check', exact: true }).click();
	await expect(review.locator('.ix-feedback')).toContainText('Correct.');
});

test('a review export can be imported on the dashboard', async ({ page }) => {
	await missStagedDiffQuestion(page);
	await page.goto('/review/');
	const [download] = await Promise.all([page.waitForEvent('download'), page.locator('[data-review-export]').click()]);
	const file = readFileSync(await download.path());
	await page.evaluate(() => localStorage.clear());
	await page.goto('/');
	await page
		.locator('[data-import-file]')
		.setInputFiles({ name: 'review.json', mimeType: 'application/json', buffer: file });
	await expect(page.locator('[data-progress-status]')).toHaveText('Imported review questions.');
	const cards = await page.evaluate((key) => Object.keys(JSON.parse(localStorage.getItem(key) || '{}').cards), REVIEW_KEY);
	expect(cards).toEqual(['m2-git-2']);
});

test('importing an unrelated file says so', async ({ page }) => {
	await page.goto('/');
	await page
		.locator('[data-import-file]')
		.setInputFiles({ name: 'other.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') });
	await expect(page.locator('[data-progress-status]')).toHaveText('That file has no progress or review data in it.');
});

test('the exam clock is silent, warns at marks, and can restart', async ({ page }) => {
	await page.clock.install();
	await page.goto('/reference/exam-llm/');
	await page.locator('[data-exam-minutes]').selectOption('15');
	await page.locator('[data-exam-start]').click();
	await expect(page.locator('[data-exam-clock]')).toHaveAttribute('aria-live', 'off');
	const announce = page.locator('[data-exam-announce]');
	await expect(announce).toHaveText('Exam started. 15 minutes.');
	await page.clock.runFor(5 * 60 * 1000 + 1000);
	await expect(announce).toHaveText('10 minutes left.');
	await page.clock.runFor(10 * 60 * 1000);
	await expect(announce).toContainText('Exam submitted.');
	await page.getByRole('button', { name: 'Start again' }).click();
	await expect(page.locator('.exam-card').first()).toBeVisible();
});

test('a flashcard marked Got it leaves the Again pile', async ({ page }) => {
	await page.goto('/practice/concept-flashcards.html');
	await expect(page.getByRole('link', { name: 'Back to the practice hub' })).toBeVisible();
	await page.locator('#flip').click();
	await page.locator('#again').click();
	await expect(page.locator('#status')).toContainText('1 in Again pile');
	await page.locator('#redoAgain').click();
	await page.locator('#flip').click();
	await page.locator('#good').click();
	await expect(page.locator('#status')).toContainText('0 in Again pile');
});

test('the agent loop finishes only when the budget allows', async ({ page }) => {
	await page.goto('/10-agents/tools-loop-and-stopping/');
	const step = page.locator('[data-loop-step]');
	await step.click();
	await step.click();
	await expect(page.locator('[data-loop-status]')).toContainText('budget exhausted after 2 steps');
	await page.locator('[data-loop-budget]').fill('3');
	for (let i = 0; i < 3; i += 1) await step.click();
	await expect(page.locator('[data-loop-status]')).toContainText('finished within the budget');
});

test('the tokeniser keeps a space with its word', async ({ page }) => {
	await page.goto('/06-nlp-transformers/tokens-and-embeddings/');
	await expect(page.locator('[data-token-count]')).toContainText('9 approximate tokens');
});

test('the VRAM budget converts weights to GiB', async ({ page }) => {
	await page.goto('/12-mlops/hosting-a-model/');
	await expect(page.locator('[data-vram-result]')).toContainText('Weights about 13.0 GiB');
	await expect(page.locator('[data-vram-result]')).toContainText('Estimated users: 15');
});

for (const route of ['/', '/08-rag/', '/12-mlops/hosting-a-model/', '/reference/formulas/']) {
	test(`${route} does not widen a phone screen`, async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 750 });
		await page.goto(route);
		const width = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(width).toBeLessThanOrEqual(375);
	});
}

test('home path finder updates recommendation as skills are ticked', async ({ page }) => {
	await page.goto('/');
	const title = page.locator('[data-finder-title]');
	await expect(title).toContainText('Module 1');
	await page.locator('[data-finder-idx="0"]').check();
	await page.locator('[data-finder-idx="1"]').check();
	await expect(title).toContainText('Module 2');
	await page.locator('[data-finder-reset]').click();
	await expect(title).toContainText('Module 1');
});

test('diagram frame expands, closes on Escape, and syncs theme', async ({ page }) => {
	await page.goto('/08-rag/');
	const frame = page.locator('[data-diagram-frame]').first();
	const expand = frame.locator('[data-diagram-expand]');
	const iframe = frame.locator('[data-diagram-iframe]');
	await expect(iframe).toHaveAttribute('src', /theme=(light|dark)/);
	await expand.click();
	await expect(frame).toHaveAttribute('data-expanded', 'true');
	await page.keyboard.press('Escape');
	await expect(frame).toHaveAttribute('data-expanded', 'false');
});

test('accessibility settings switch theme, OpenDyslexic font, text size, contrast, motion, spacing, and width and persist across pages', async ({ page }) => {
	await page.goto('/');
	await page.locator('[data-a11y-open]').first().click();
	const dialog = page.locator('#lae-a11y-dialog');
	await expect(dialog).toBeVisible();

	await dialog.locator('[data-a11y-theme="dark"]').click();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

	await dialog.locator('[data-a11y-contrast]').click();
	await expect(page.locator('html')).toHaveAttribute('data-contrast', 'high');

	await dialog.locator('[data-a11y-motion]').click();
	await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');

	await dialog.locator('[data-a11y-font="opendyslexic"]').click();
	await expect(page.locator('html')).toHaveAttribute('data-font', 'opendyslexic');
	const fontFamily = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
	expect(fontFamily).toContain('OpenDyslexic');

	await dialog.locator('[data-a11y-larger]').click();
	await expect(dialog.locator('[data-a11y-size-label]')).toHaveText('115%');

	await dialog.locator('[data-a11y-spacing="wide"]').click();
	await expect(page.locator('html')).toHaveAttribute('data-spacing', 'wide');

	await dialog.locator('[data-a11y-width="narrow"]').click();
	await expect(page.locator('html')).toHaveAttribute('data-width', 'narrow');

	await dialog.locator('[data-a11y-done]').click();
	await expect(dialog).not.toBeVisible();

	// Persist across navigation to another lesson page
	await page.goto('/01-environment/');
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await expect(page.locator('html')).toHaveAttribute('data-contrast', 'high');
	await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
	await expect(page.locator('html')).toHaveAttribute('data-font', 'opendyslexic');
	await expect(page.locator('html')).toHaveAttribute('data-spacing', 'wide');
	await expect(page.locator('html')).toHaveAttribute('data-width', 'narrow');
	const scale = await page.evaluate(() => document.documentElement.style.getPropertyValue('--lae-font-scale'));
	expect(scale).toBe('1.15');

	// Reset restores all defaults
	await page.locator('[data-a11y-open]').first().click();
	await dialog.locator('[data-a11y-reset]').click();
	await expect(dialog.locator('[data-a11y-size-label]')).toHaveText('100%');
	for (const attr of ['data-font', 'data-contrast', 'data-motion', 'data-spacing', 'data-width']) {
		expect(await page.locator('html').getAttribute(attr)).toBeNull();
	}
});

test('accessibility settings propagate to SVG visuals, System Design pages, and embedded DiagramFrame iframes', async ({ page }) => {
	await page.goto('/system-design/enterprise-rag/');
	await page.locator('[data-a11y-open]').first().click();
	const dialog = page.locator('#lae-a11y-dialog');
	await dialog.locator('[data-a11y-font="opendyslexic"]').click();
	await dialog.locator('[data-a11y-contrast]').click();
	await dialog.locator('[data-a11y-motion]').click();
	await dialog.locator('[data-a11y-done]').click();

	// DiagramFrame iframe receives data-contrast, data-motion, and data-font
	const iframe = page.locator('[data-diagram-iframe]').first();
	await iframe.scrollIntoViewIfNeeded();
	await expect
		.poll(async () =>
			iframe.evaluate((el: HTMLIFrameElement) => {
				const doc = el.contentDocument?.documentElement;
				return doc
					? {
							contrast: doc.getAttribute('data-contrast'),
							motion: doc.getAttribute('data-motion'),
							font: doc.getAttribute('data-font'),
						}
					: null;
			}),
		)
		.toEqual({ contrast: 'high', motion: 'reduced', font: 'opendyslexic' });

	// SVG diagram labels on lesson pages also inherit OpenDyslexic
	await page.goto('/13-scoping/scoping-and-discovery/');
	const svgFont = await page
		.locator('.lae-concept-card svg text')
		.first()
		.evaluate((el) => getComputedStyle(el).fontFamily);
	expect(svgFont).toContain('OpenDyslexic');

	// Start Here homepage stays clean without a Read Aloud bar above the hero
	await page.goto('/');
	await expect(page.locator('[data-read-aloud]')).toHaveCount(0);
	await expect(page.locator('[data-time-estimate]')).toHaveCount(0);
});


test('a phone can open display settings from the header', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 750 });
	await page.goto('/08-rag/');
	await page.locator('header.header [data-a11y-open]').click();
	await expect(page.locator('#lae-a11y-dialog')).toBeVisible();
});

test('diagrams on a phone keep readable labels and scroll by keyboard', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 750 });
	await page.goto('/08-rag/retrieval-and-metrics/');
	const stage = page.locator('.lae-concept-stage').first();
	await expect(stage).toHaveAttribute('tabindex', '0');
	expect(await stage.locator('svg').evaluate((el) => el.getBoundingClientRect().width)).toBeGreaterThan(700);
	await stage.focus();
	await page.keyboard.press('ArrowRight');
	await expect.poll(() => stage.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

test('the sidebar opens only the current module', async ({ page }) => {
	await page.goto('/08-rag/retrieval-and-metrics/');
	const sidebar = page.locator('nav.sidebar');
	await expect(sidebar.locator('a[aria-current="page"]')).toBeVisible();
	await expect(sidebar.locator('a[href="/02-python-git/git-history/"]')).toBeHidden();
});

test('section play buttons sit outside the heading and are named by their visible text', async ({ page }) => {
	await page.goto('/08-rag/retrieval-and-metrics/');
	await expect(page.locator('#metrics')).toHaveText('Metrics');
	await expect(page.getByRole('button', { name: 'Play from here: Metrics' })).toBeVisible();
});

test('module progress is folded until there is some', async ({ page }) => {
	await page.goto('/');
	const drawer = page.locator('[data-module-drawer]');
	await expect(drawer).not.toHaveAttribute('open');
	await page.goto('/08-rag/');
	await page.goto('/');
	await expect(drawer).toHaveAttribute('open');
});

test('OpenDyslexic at the largest size fits a small phone', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 750 });
	await page.addInitScript(() =>
		localStorage.setItem('learn-ai-engineering:a11y:v1', JSON.stringify({ font: 'opendyslexic', scale: 1.45 })),
	);
	for (const route of ['/', '/02-python-git/git-workflow/']) {
		await page.goto(route);
		expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(320);
	}
});
