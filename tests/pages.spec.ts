import { expect, test } from '@playwright/test';
import { siteRoutes, watchConsole } from './helpers';

const routes = siteRoutes();

test('the build produced pages', () => {
	expect(routes.length).toBeGreaterThan(80);
});

test('loads the not-found page without console errors', async ({ page }) => {
	const errors = watchConsole(page);
	const response = await page.goto('/404.html', { waitUntil: 'domcontentloaded' });
	expect(response?.ok()).toBeTruthy();
	await expect(page.locator('body')).toBeVisible();
	expect(errors, errors.join('\n')).toEqual([]);
});

for (const route of routes) {
	test(`loads ${route} without console errors`, async ({ page }) => {
		const errors = watchConsole(page);
		const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
		expect(response?.ok(), `${route} should return success`).toBeTruthy();
		await expect(page.locator('main')).toBeVisible();
		await page.waitForTimeout(300);
		expect(errors, errors.join('\n')).toEqual([]);
	});
}
