#!/usr/bin/env node
/**
 * Convert Obsidian-flavoured Markdown into Starlight-friendly Markdown.
 *
 * - Wikilinks [[Note]] and [[Note|label]] become normal links via a name-to-URL map.
 *   Unresolved names become plain text.
 * - Embeds ![[file]] become Markdown images when the target looks like an image.
 * - Callouts (> [!note], [!question], [!success], [!example], [!warning], ...)
 *   become Starlight asides. [!question] becomes a reveal-answer <details> block
 *   unless --question-asides is set.
 * - Frontmatter drops note-keeping fields (course, source, aliases, and similar),
 *   and any field or tag that holds one of your private terms. Those terms live in
 *   a file that is never committed: scripts/private-terms.local.txt, one per line.
 *   Without that file, only the title and description are kept.
 *
 * Usage:
 *   node scripts/convert-obsidian.mjs <input.md> [--map scripts/note-url-map.json] [--out out.md]
 *     [--private-terms scripts/private-terms.local.txt] [--question-asides]
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DROP_FRONTMATTER_KEYS = new Set([
	'aliases',
	'alias',
	'course',
	'source',
	'cssclass',
	'cssclasses',
	'created',
	'updated',
	'date',
	'version',
]);

/** Kept when there are no private terms to check the other fields against. */
const SAFE_FRONTMATTER_KEYS = new Set(['title', 'description']);

const DEFAULT_PRIVATE_TERMS = fileURLToPath(new URL('./private-terms.local.txt', import.meta.url));

const ASIDE_TYPE = {
	note: 'note',
	info: 'note',
	todo: 'note',
	abstract: 'note',
	summary: 'note',
	tldr: 'note',
	example: 'tip',
	hint: 'tip',
	tip: 'tip',
	important: 'caution',
	warning: 'caution',
	caution: 'caution',
	attention: 'caution',
	success: 'tip',
	check: 'tip',
	done: 'tip',
	question: 'note',
	faq: 'note',
	help: 'note',
	failure: 'danger',
	fail: 'danger',
	missing: 'danger',
	danger: 'danger',
	error: 'danger',
	bug: 'danger',
	quote: 'note',
	cite: 'note',
};

function parseArgs(argv) {
	const args = { input: null, map: null, out: null, privateTerms: null, questionAsides: false };
	for (let i = 2; i < argv.length; i++) {
		const a = argv[i];
		if (a === '--map') args.map = argv[++i];
		else if (a === '--out') args.out = argv[++i];
		else if (a === '--private-terms') args.privateTerms = argv[++i];
		else if (a === '--question-asides') args.questionAsides = true;
		else if (a === '--help' || a === '-h') args.help = true;
		else if (!args.input) args.input = a;
		else throw new Error(`Unexpected argument: ${a}`);
	}
	return args;
}

function splitFrontmatter(text) {
	if (!text.startsWith('---\n') && !text.startsWith('---\r\n')) {
		return { data: {}, body: text };
	}
	const end = text.indexOf('\n---', 4);
	if (end === -1) return { data: {}, body: text };
	const raw = text.slice(4, end).replace(/\r/g, '');
	const body = text.slice(end + 4).replace(/^\r?\n/, '');
	return { data: parseSimpleYaml(raw), body };
}

function parseSimpleYaml(raw) {
	const data = {};
	let currentKey = null;
	for (const line of raw.split('\n')) {
		if (!line.trim()) continue;
		const listItem = line.match(/^\s+-\s+(.*)$/);
		if (listItem && currentKey) {
			if (!Array.isArray(data[currentKey])) data[currentKey] = [];
			data[currentKey].push(stripQuotes(listItem[1].trim()));
			continue;
		}
		const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
		if (!kv) continue;
		currentKey = kv[1];
		const value = kv[2].trim();
		data[currentKey] = value === '' ? [] : stripQuotes(value);
	}
	return data;
}

function stripQuotes(value) {
	if (
		(value.startsWith('"') && value.endsWith('"')) ||
		(value.startsWith("'") && value.endsWith("'"))
	) {
		return value.slice(1, -1);
	}
	return value;
}

/** One term per line. Blank lines and lines that start with # are skipped. */
function parsePrivateTerms(text) {
	return text
		.split(/\r?\n/)
		.map((line) => line.trim())
		.filter((line) => line && !line.startsWith('#'));
}

/** Returns null when the default file is not there, so the caller can be careful instead. */
function loadPrivateTerms(path) {
	if (!path && !existsSync(DEFAULT_PRIVATE_TERMS)) return null;
	const terms = parsePrivateTerms(readFileSync(path ? resolve(path) : DEFAULT_PRIVATE_TERMS, 'utf8'));
	return terms.length ? terms : null;
}

function cleanFrontmatter(data, privateTerms = null) {
	const terms = privateTerms?.length ? privateTerms.map((term) => term.toLowerCase()) : null;
	const isPrivate = (value) => terms !== null && terms.some((term) => String(value).toLowerCase().includes(term));
	const kept = {};
	for (const [key, value] of Object.entries(data)) {
		if (DROP_FRONTMATTER_KEYS.has(key.toLowerCase())) continue;
		if (!terms && !SAFE_FRONTMATTER_KEYS.has(key.toLowerCase())) continue;
		if (key === 'tags' && Array.isArray(value)) {
			const tags = value.filter((tag) => !isPrivate(tag));
			if (tags.length) kept.tags = tags;
			continue;
		}
		const rendered = Array.isArray(value) ? value.join(' ') : value;
		if (isPrivate(key) || isPrivate(rendered)) continue;
		kept[key] = value;
	}
	return kept;
}

function dumpFrontmatter(data) {
	const keys = Object.keys(data);
	if (!keys.length) return '';
	const lines = ['---'];
	for (const key of keys) {
		const value = data[key];
		if (Array.isArray(value)) {
			lines.push(`${key}:`);
			for (const item of value) lines.push(`  - ${item}`);
		} else if (/[:#{}[\],&*?]|^\s|\s$/.test(String(value))) {
			lines.push(`${key}: ${JSON.stringify(String(value))}`);
		} else {
			lines.push(`${key}: ${value}`);
		}
	}
	lines.push('---', '');
	return lines.join('\n');
}

function loadMap(mapPath) {
	if (!mapPath) return {};
	return JSON.parse(readFileSync(resolve(mapPath), 'utf8'));
}

function convertWikilinks(text, noteMap) {
	return text.replace(/!?\[\[([^\]]+)\]\]/g, (full, inner) => {
		const embed = full.startsWith('!');
		const [targetPart, labelPart] = inner.split('|');
		const target = targetPart.split('#')[0].trim();
		const heading = targetPart.includes('#')
			? targetPart.slice(targetPart.indexOf('#') + 1).trim()
			: '';
		const label = (labelPart || target).trim();
		if (embed) {
			if (/\.(png|jpe?g|gif|webp|svg)$/i.test(target)) {
				return `![${label}](${target})`;
			}
			return label;
		}
		const url = noteMap[target] || noteMap[label];
		if (!url) return label;
		const hash = heading ? `#${slugify(heading)}` : '';
		return `[${label}](${url}${hash})`;
	});
}

function slugify(text) {
	return text
		.toLowerCase()
		.replace(/[^\w\s-]/g, '')
		.trim()
		.replace(/\s+/g, '-');
}

function stripCalloutPrefix(line) {
	if (line.startsWith('> ')) return line.slice(2);
	if (line === '>') return '';
	if (line.startsWith('>')) return line.slice(1);
	return line;
}

function convertCallouts(text, { questionAsides }) {
	const lines = text.split('\n');
	const out = [];
	let i = 0;
	while (i < lines.length) {
		const start = lines[i].match(/^>\s*\[!([^\]]+)\]([+-])?\s*(.*)$/);
		if (!start) {
			out.push(lines[i]);
			i += 1;
			continue;
		}
		const kind = start[1].trim().toLowerCase();
		const title = start[3].trim();
		const body = [];
		i += 1;
		while (i < lines.length && (lines[i].startsWith('>') || lines[i] === '')) {
			if (lines[i] === '' && i + 1 < lines.length && !lines[i + 1].startsWith('>')) {
				break;
			}
			if (lines[i] === '') {
				body.push('');
				i += 1;
				continue;
			}
			body.push(stripCalloutPrefix(lines[i]));
			i += 1;
		}
		const bodyText = body.join('\n').replace(/^\n+/, '').replace(/\n+$/, '');
		if ((kind === 'question' || kind === 'faq' || kind === 'success') && !questionAsides) {
			const summary = title || 'Check yourself';
			out.push('<details>');
			out.push(`<summary>${summary}</summary>`);
			out.push('');
			if (bodyText) out.push(bodyText);
			out.push('');
			out.push('</details>');
			out.push('');
		} else {
			const aside = ASIDE_TYPE[kind] || 'note';
			const heading = title ? `[${title}]` : '';
			out.push(`:::${aside}${heading}`);
			if (bodyText) out.push(bodyText);
			out.push(':::');
			out.push('');
		}
	}
	return out.join('\n');
}

function convert(markdown, noteMap, options = {}) {
	const { data, body } = splitFrontmatter(markdown.replace(/^\uFEFF/, ''));
	const cleaned = cleanFrontmatter(data, options.privateTerms);
	let converted = convertWikilinks(body, noteMap);
	converted = convertCallouts(converted, {
		questionAsides: Boolean(options.questionAsides),
	});
	converted = converted.replace(/\n{3,}/g, '\n\n').trim() + '\n';
	return dumpFrontmatter(cleaned) + converted;
}

function main() {
	const args = parseArgs(process.argv);
	if (args.help || !args.input) {
		console.log(
			'Usage: node scripts/convert-obsidian.mjs <input.md> [--map map.json] [--out out.md] [--private-terms terms.txt] [--question-asides]',
		);
		process.exit(args.help ? 0 : 1);
	}
	const input = readFileSync(resolve(args.input), 'utf8');
	const noteMap = loadMap(args.map);
	const privateTerms = loadPrivateTerms(args.privateTerms);
	if (!privateTerms) {
		console.error(
			'No private terms found, so only the title and description were kept. Check both by hand. To keep tags and other fields, list your private terms in scripts/private-terms.local.txt, one per line. Git ignores that file.',
		);
	}
	const output = convert(input, noteMap, { questionAsides: args.questionAsides, privateTerms });
	if (args.out) writeFileSync(resolve(args.out), output);
	else process.stdout.write(output);
}

const isDirectRun = process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname);
if (isDirectRun) main();

export { convert, convertWikilinks, convertCallouts, cleanFrontmatter };
