import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { watchConsole } from './helpers';

const DIR = 'public/diagrams';
const diagrams = readdirSync(DIR).filter((name) => name.endsWith('.html'));

test('no diagram carries the drawing tool’s feedback menu or an email link', () => {
	expect(diagrams.length).toBeGreaterThan(0);
	for (const name of diagrams) {
		const html = readFileSync(join(DIR, name), 'utf8');
		expect(html.includes('<footer class="page-feedback'), name).toBe(false);
		expect(html.includes('id="page-feedback-menu"'), name).toBe(false);
		expect(/mailto:/i.test(html), name).toBe(false);
		expect(html.includes('data-copy-email="'), name).toBe(false);
	}
});

test('every diagram keeps its licence notices and says what was changed', () => {
	for (const name of diagrams) {
		const html = readFileSync(join(DIR, name), 'utf8');
		expect(html.includes('id="archify-software-notices"'), name).toBe(true);
		expect(html.includes('Apache License'), name).toBe(true);
		expect(html.includes('SIL OPEN FONT LICENSE'), name).toBe(true);
		expect(html.includes('the Archify feedback footer was removed'), name).toBe(true);
	}
});

for (const query of ['', '?embed=1']) {
	test(`every diagram still draws without errors${query ? ' when embedded' : ''}`, async ({ page }) => {
		test.setTimeout(120_000);
		const errors = watchConsole(page);
		for (const name of diagrams) {
			await page.goto(`/diagrams/${name}${query}`);
			await expect(page.locator('svg[aria-labelledby~="archify-diagram-title"]').first(), name).toBeVisible();
			expect(errors, name).toEqual([]);
		}
	});
}
