import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const NOTE = `---
title: Vector search
description: Finding similar text
course: Example Academy
source: a workbook
status: Draft for Example Academy
level: beginner
tags:
  - search
  - example-academy/week-1
---
Body text.
`;

function convert(notePath: string, termsPath: string) {
	return spawnSync(process.execPath, ['scripts/convert-obsidian.mjs', notePath, '--private-terms', termsPath], {
		encoding: 'utf8',
	});
}

test('frontmatter that holds a private term is dropped', ({}, testInfo) => {
	const note = testInfo.outputPath('note.md');
	const terms = testInfo.outputPath('terms.txt');
	writeFileSync(note, NOTE);
	writeFileSync(terms, '# one term per line\nEXAMPLE ACADEMY\n\nexample-academy\n');
	const { status, stdout } = convert(note, terms);
	expect(status).toBe(0);
	expect(stdout).toContain('title: Vector search');
	expect(stdout).toContain('level: beginner');
	expect(stdout).toContain('  - search');
	expect(stdout).toContain('Body text.');
	expect(stdout.toLowerCase()).not.toMatch(/example.academy/);
	expect(stdout).not.toContain('source:');
});

test('with no private terms, only the title and description are kept', ({}, testInfo) => {
	const note = testInfo.outputPath('note.md');
	const terms = testInfo.outputPath('terms.txt');
	writeFileSync(note, NOTE);
	writeFileSync(terms, '# nothing yet\n');
	const { status, stdout, stderr } = convert(note, terms);
	expect(status).toBe(0);
	expect(stderr).toContain('No private terms found');
	expect(stdout).toBe('---\ntitle: Vector search\ndescription: Finding similar text\n---\nBody text.\n');
});
