import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';

export function siteRoutes(dir = 'dist', prefix = ''): string[] {
	const routes: string[] = [];
	for (const name of readdirSync(dir)) {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) {
			if (name === 'pagefind' || name === '_astro' || name === 'diagrams') continue;
			routes.push(...siteRoutes(path, `${prefix}/${name}`));
		} else if (name === 'index.html') {
			routes.push(prefix === '' ? '/' : `${prefix}/`);
		}
	}
	return routes.sort();
}

export function watchConsole(page: Page): string[] {
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(error.message));
	page.on('console', (message) => {
		if (message.type() === 'error') errors.push(message.text());
	});
	return errors;
}
