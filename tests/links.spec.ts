import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

type FoundLink = {
	page: string;
	url: string;
};

function htmlFiles(dir = 'dist', prefix = ''): string[] {
	const files: string[] = [];
	for (const name of readdirSync(dir)) {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) {
			if (name === 'pagefind' || name === '_astro') continue;
			files.push(...htmlFiles(path, `${prefix}/${name}`));
		} else if (name.endsWith('.html')) {
			files.push(prefix === '' ? `/${name}` : `${prefix}/${name}`);
		}
	}
	return files.sort();
}

function pageUrl(file: string): string {
	if (file === '/index.html') return '/';
	if (file.endsWith('/index.html')) return file.slice(0, -'index.html'.length);
	return file;
}

function stripNonMarkup(html: string): string {
	return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

function idsIn(html: string): Set<string> {
	const ids = new Set<string>();
	for (const match of html.matchAll(/\b(?:id|name)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
		const value = match[1] ?? match[2] ?? match[3];
		if (value) ids.add(decodeURIComponent(value));
	}
	return ids;
}

function collectLinks(html: string): string[] {
	const urls: string[] = [];
	for (const match of stripNonMarkup(html).matchAll(/\b(?:href|src|poster)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
		const url = (match[1] ?? match[2] ?? '').trim();
		if (url) urls.push(url);
	}
	return urls;
}

function resolveInternal(page: string, raw: string): { path: string; hash: string } | null {
	if (/^(?:mailto|tel|javascript|data|blob):/i.test(raw)) return null;
	if (/^https?:\/\//i.test(raw)) return null;
	const parsed = new URL(raw, `http://local${page}`);
	if (parsed.origin !== 'http://local') return null;
	return {
		path: decodeURIComponent(parsed.pathname),
		hash: decodeURIComponent(parsed.hash.replace(/^#/, '')),
	};
}

function distFileFor(urlPath: string): string | null {
	const relative = urlPath === '/' ? 'index.html' : urlPath.replace(/^\//, '');
	const candidates = [relative, `${relative.replace(/\/$/, '')}/index.html`, `${relative.replace(/\/$/, '')}.html`];
	for (const candidate of candidates) {
		try {
			if (statSync(join('dist', candidate)).isFile()) return candidate;
		} catch {
			// Try the next candidate.
		}
	}
	return null;
}

test('internal links and fragments resolve', async ({ request }) => {
	const files = htmlFiles();
	expect(files.length).toBeGreaterThan(80);

	const broken: string[] = [];
	const checked = new Set<string>();
	const htmlCache = new Map<string, string>();

	const loadHtml = (file: string) => {
		const cached = htmlCache.get(file);
		if (cached !== undefined) return cached;
		const html = readFileSync(join('dist', file.replace(/^\//, '')), 'utf8');
		htmlCache.set(file, html);
		return html;
	};

	for (const file of files) {
		const page = pageUrl(file);
		const html = loadHtml(file);
		const pageIds = idsIn(html);

		for (const raw of collectLinks(html)) {
			if (raw.startsWith('#')) {
				const hash = decodeURIComponent(raw.slice(1));
				if (hash && !pageIds.has(hash)) broken.push(`${page} -> ${raw} (missing fragment)`);
				continue;
			}

			const resolved = resolveInternal(page, raw);
			if (!resolved) continue;

			const targetFile = distFileFor(resolved.path);
			if (!targetFile) {
				broken.push(`${page} -> ${raw} (missing ${resolved.path})`);
				continue;
			}

			if (!checked.has(resolved.path)) {
				checked.add(resolved.path);
				const response = await request.get(resolved.path);
				if (!response.ok()) broken.push(`${page} -> ${raw} (HTTP ${response.status()})`);
			}

			if (resolved.hash && targetFile.endsWith('.html')) {
				const targetIds = idsIn(loadHtml(`/${targetFile}`));
				if (!targetIds.has(resolved.hash)) {
					broken.push(`${page} -> ${raw} (missing fragment on ${resolved.path})`);
				}
			}
		}
	}

	expect(checked.size).toBeGreaterThan(80);
	expect(broken, broken.join('\n')).toEqual([]);
});
