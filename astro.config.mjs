// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { SITE_URL } from './src/site-settings.mjs';
import rehypeSectionTimes from './src/plugins/rehype-section-times.ts';

// https://astro.build/config
export default defineConfig({
	site: SITE_URL || undefined,
	markdown: {
		processor: unified({
			remarkPlugins: [remarkMath],
			rehypePlugins: [rehypeKatex, rehypeSectionTimes],
		}),
	},
	integrations: [
		mermaid({ autoTheme: true }),
		starlight({
			title: 'Learn to be an AI engineer',
			description:
				'A personal learning site: environment setup, software engineering, and the path toward building AI systems.',
			customCss: ['./src/styles/custom.css'],
			components: {
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/AccessibilityControls.astro',
				MarkdownContent: './src/components/MarkdownContent.astro',
				Footer: './src/components/Footer.astro',
			},
			sidebar: [
				{
					label: '0 · Start here',
					items: [
						{ label: 'How this site works', slug: 'index' },
						{ label: 'Interactive practice and review', slug: 'interactive' },
						{ label: 'Review missed questions', slug: 'review' },
						{ label: 'Topic maps', slug: 'topic-maps' },
						{ label: 'About', slug: 'about' },
					],
				},
				{
					label: '1 · Your developer environment',
					items: [{ autogenerate: { directory: '01-environment' } }],
				},
				{
					label: '2 · Python, environments and Git',
					items: [{ autogenerate: { directory: '02-python-git' } }],
				},
				{
					label: '3 · Software engineering for AI',
					items: [{ autogenerate: { directory: '03-software-engineering' } }],
				},
				{
					label: '4 · Data wrangling and classical ML',
					items: [{ autogenerate: { directory: '04-data-ml' } }],
				},
				{
					label: '5 · Neural networks, vision and time series',
					items: [{ autogenerate: { directory: '05-neural-nets' } }],
				},
				{
					label: '6 · NLP and how transformers work',
					items: [{ autogenerate: { directory: '06-nlp-transformers' } }],
				},
				{
					label: '7 · Calling LLMs',
					items: [{ autogenerate: { directory: '07-calling-llms' } }],
				},
				{
					label: '8 · Retrieval-augmented generation',
					items: [{ autogenerate: { directory: '08-rag' } }],
				},
				{
					label: '9 · Evaluating AI systems',
					items: [{ autogenerate: { directory: '09-evaluation' } }],
				},
				{
					label: '10 · Agents and tool use',
					items: [{ autogenerate: { directory: '10-agents' } }],
				},
				{
					label: '11 · Safety, observability and cost',
					items: [{ autogenerate: { directory: '11-safety-observability' } }],
				},
				{
					label: '12 · MLOps, model hosting and deployment',
					items: [{ autogenerate: { directory: '12-mlops' } }],
				},
				{
					label: '13 · Scoping, system design and portfolio',
					items: [{ autogenerate: { directory: '13-scoping' } }],
				},
				{
					label: 'System design case studies',
					items: [{ autogenerate: { directory: 'system-design' } }],
				},
				{
					label: 'Capstones',
					items: [{ autogenerate: { directory: 'capstones' } }],
				},
				{
					label: 'R · Reference and practice hub',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
