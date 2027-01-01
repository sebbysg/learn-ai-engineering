import { readFileSync } from 'node:fs';
import { estimatePage } from '../lib/reading-time';

type HastNode = {
	type: string;
	tagName?: string;
	children?: HastNode[];
	properties?: Record<string, unknown>;
	value?: string;
};

function insertBadges(node: HastNode, sections: { minutes: number }[], state: { index: number }) {
	if (!node.children) return;
	for (let i = 0; i < node.children.length; i += 1) {
		const child = node.children[i];
		if (child.type === 'element' && child.tagName === 'h2') {
			const section = sections[state.index];
			state.index += 1;
			if (!section) continue;
			node.children.splice(i + 1, 0, {
				type: 'element',
				tagName: 'p',
				properties: { className: ['time-badge'], dataSectionTime: '' },
				children: [{ type: 'text', value: `${section.minutes} min` }],
			});
			i += 1;
			continue;
		}
		insertBadges(child, sections, state);
	}
}

export default function rehypeSectionTimes() {
	return (tree: HastNode, file: { path?: string; history?: string[] }) => {
		const path = file.path || file.history?.[0];
		if (!path || !/\.(md|mdx)$/.test(path)) return;
		let source = '';
		try {
			source = readFileSync(path, 'utf8');
		} catch {
			return;
		}
		insertBadges(tree, estimatePage(source).sections, { index: 0 });
	};
}
