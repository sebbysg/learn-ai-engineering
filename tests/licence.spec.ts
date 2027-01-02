import { expect, test } from '@playwright/test';

const LINE =
	'By Sebastian Cheok and contributors. Except where noted, lessons are under Creative Commons BY-SA 4.0 and code is under the MIT License. See which licence covers what.';

for (const route of ['/', '/about/', '/08-rag/improving-rag/', '/system-design/chat/']) {
	test(`${route} ends with one licence line`, async ({ page }) => {
		await page.goto(route);
		const line = page.locator('.licence-line');
		await expect(line).toHaveCount(1);
		await expect(line).toBeVisible();
		await expect(line).toHaveText(LINE, { useInnerText: true });
		// Each link makes sense when a screen reader lists links on their own.
		await expect(line.getByRole('link', { name: 'Creative Commons BY-SA 4.0', exact: true })).toHaveAttribute(
			'href',
			'https://creativecommons.org/licenses/by-sa/4.0/',
		);
		await expect(line.getByRole('link', { name: 'MIT License', exact: true })).toHaveAttribute('href', /\/LICENSE$/);
		await expect(line.getByRole('link', { name: 'See which licence covers what', exact: true })).toHaveAttribute(
			'href',
			/#licences$/,
		);
		// Otherwise a search for "licence" would match every page.
		await expect(line).toHaveAttribute('data-pagefind-ignore', '');
	});
}

test('the About page explains the licences', async ({ page }) => {
	await page.goto('/about/');
	await expect(page.getByRole('heading', { name: 'Licences', level: 2 })).toBeVisible();
	await expect(page.locator('.sl-markdown-content')).toContainText('share your version under the same licence');
});

for (const theme of ['light', 'dark']) {
	for (const contrast of ['default', 'high']) {
		test(`the licence line is readable on a phone at the largest text size: ${theme}, ${contrast} contrast`, async ({ page }) => {
			await page.addInitScript(
				([t, c]) => {
					localStorage.setItem('starlight-theme', t);
					localStorage.setItem(
						'learn-ai-engineering:a11y:v1',
						JSON.stringify({ font: 'opendyslexic', scale: 1.45, contrast: c, spacing: 'wide' }),
					);
				},
				[theme, contrast],
			);
			await page.setViewportSize({ width: 320, height: 800 });
			await page.goto('/about/');
			await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
			if (contrast === 'high') await expect(page.locator('html')).toHaveAttribute('data-contrast', 'high');

			const line = page.locator('.licence-line');
			await line.scrollIntoViewIfNeeded();
			const look = await line.evaluate((element) => {
				const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
				const luminance = (colour: string) => {
					canvas.fillStyle = colour;
					canvas.fillRect(0, 0, 1, 1);
					const [r, g, b] = [...canvas.getImageData(0, 0, 1, 1).data].map((value) => {
						const channel = value / 255;
						return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
					});
					return 0.2126 * r + 0.7152 * g + 0.0722 * b;
				};
				const back = luminance(getComputedStyle(document.body).backgroundColor);
				const ratio = (node: Element) => {
					const front = luminance(getComputedStyle(node).color);
					return (Math.max(front, back) + 0.05) / (Math.min(front, back) + 0.05);
				};
				const links = [...element.querySelectorAll('a')];
				const box = element.getBoundingClientRect();
				return {
					lowestRatio: Math.min(...[element, ...links].map(ratio)),
					underlined: links.every((link) => getComputedStyle(link).textDecorationLine === 'underline'),
					fontSize: parseFloat(getComputedStyle(element).fontSize),
					fits: element.scrollWidth <= element.clientWidth && box.left >= 0 && box.right <= window.innerWidth,
				};
			});
			expect(look.lowestRatio).toBeGreaterThanOrEqual(contrast === 'high' ? 7 : 4.5);
			expect(look.underlined).toBe(true);
			// 14px at normal size, so about 20px here.
			expect(look.fontSize).toBeGreaterThan(18);
			expect(look.fits).toBe(true);
		});
	}
}
