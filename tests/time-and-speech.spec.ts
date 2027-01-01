import { expect, test } from '@playwright/test';

test('lesson and system design pages show time badges', async ({ page }) => {
	await page.goto('/02-python-git/python-essentials/');
	await expect(page.locator('[data-time-estimate]')).toContainText('Read');
	await expect(page.locator('[data-time-estimate]')).toContainText('Listen');
	await expect(page.locator('.time-badge').first()).toBeVisible();
	await expect(page.locator('h2').first()).not.toContainText('min');

	await page.goto('/system-design/url-shortener/');
	await expect(page.locator('[data-time-estimate]')).toContainText('Read');
	await expect(page.locator('.time-badge').first()).toBeVisible();
	await expect(page.locator('#the-problem')).toHaveCount(1);
});

test('module overview and case study index list lesson times', async ({ page }) => {
	await page.goto('/02-python-git/');
	await expect(page.locator('[data-lesson-times]')).toContainText('Total');
	await expect(page.locator('[data-lesson-times] a').first()).toBeVisible();

	await page.goto('/system-design/');
	await expect(page.locator('[data-lesson-times]')).toContainText('URL shortener');
	await expect(page.locator('[data-lesson-times]')).toContainText('Total');
});

test('read aloud player controls work with mocked speech', async ({ page }) => {
	await page.addInitScript(() => {
		const spoken: string[] = [];
		class FakeUtterance {
			text: string;
			rate = 1;
			voice: unknown;
			onend: (() => void) | null = null;
			constructor(text: string) {
				this.text = text;
			}
		}
		Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: FakeUtterance });
		Object.defineProperty(window, 'speechSynthesis', {
			value: {
				speak(utterance: FakeUtterance) {
					spoken.push(utterance.text);
				},
				cancel() {},
				pause() {},
				resume() {},
				getVoices() {
					return [{ name: 'Test English', lang: 'en-US', default: true }];
				},
				addEventListener() {},
			},
		});
		(window as unknown as { __spoken: string[] }).__spoken = spoken;
	});

	await page.goto('/system-design/url-shortener/');
	await expect(page.locator('[data-read-aloud]')).toBeVisible();
	await page.locator('[data-read-speed]').selectOption('1.5');
	await expect(page.locator('[data-listen-time]')).toContainText('Listen');
	await page.getByRole('button', { name: 'Play', exact: true }).click();
	await expect(page.locator('[data-read-status]')).not.toHaveText('');
	await page.getByRole('button', { name: 'Pause' }).click();
	await expect(page.locator('[data-read-status]')).toHaveText('Paused.');
	await page.getByRole('button', { name: 'Resume' }).click();
	await page.getByRole('button', { name: 'Stop' }).click();
	await expect(page.locator('[data-read-status]')).toHaveText('Stopped.');
	await page.getByRole('button', { name: /Play from/ }).first().click();
	await expect(page.locator('.read-aloud-active')).toHaveCount(1);

	const saved = await page.evaluate(() => localStorage.getItem('learn-ai-engineering:read-aloud:v1'));
	expect(saved).toContain('1.5');
});
