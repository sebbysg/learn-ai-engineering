import { readFileSync } from 'node:fs';
import { estimatePage } from '../lib/reading-time.ts';

function visit(node, fn) {
	fn(node);
	if (!node.children) return;
	for (const child of node.children) visit(child, fn);
}

export default function rehypeSectionTimes() {
	return (tree, file) => {
		const path = file.path || file.history?.[0];
		if (!path || !/\.(md|mdx)$/.test(path)) return;
		let source = '';
		try {
			source = readFileSync(path, 'utf8');
		} catch {
			return;
		}
		const sections = estimatePage(source).sections;
		let index = 0;
		visit(tree, (node) => {
			if (node.type !== 'element' || node.tagName !== 'h2') return;
			const section = sections[index];
			index += 1;
			if (!section) return;
			node.children.push({
				type: 'element',
				tagName: 'span',
				properties: { className: ['time-badge'], 'data-section-time': '' },
				children: [{ type: 'text', value: `${section.minutes} min` }],
			});
		});
	};
}
