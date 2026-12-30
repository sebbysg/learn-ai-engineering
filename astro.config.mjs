// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Learn to be an AI engineer',
			description:
				'A personal learning site: environment setup, software engineering, and the path toward building AI systems.',
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{
					label: '0 · Start here',
					items: [{ label: 'How this site works', slug: 'index' }],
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
					collapsed: true,
					items: [{ autogenerate: { directory: '04-data-ml' } }],
				},
				{
					label: '5 · Neural networks, vision and time series',
					collapsed: true,
					items: [{ autogenerate: { directory: '05-neural-nets' } }],
				},
				{
					label: '6 · NLP and how transformers work',
					collapsed: true,
					items: [{ autogenerate: { directory: '06-nlp-transformers' } }],
				},
				{
					label: '7 · Calling LLMs',
					collapsed: true,
					items: [{ autogenerate: { directory: '07-calling-llms' } }],
				},
				{
					label: '8 · Retrieval-augmented generation',
					collapsed: true,
					items: [{ autogenerate: { directory: '08-rag' } }],
				},
				{
					label: '9 · Evaluating AI systems',
					collapsed: true,
					items: [{ autogenerate: { directory: '09-evaluation' } }],
				},
				{
					label: '10 · Agents and tool use',
					collapsed: true,
					items: [{ autogenerate: { directory: '10-agents' } }],
				},
				{
					label: '11 · Safety, observability and cost',
					collapsed: true,
					items: [{ autogenerate: { directory: '11-safety-observability' } }],
				},
				{
					label: '12 · MLOps, model hosting and deployment',
					collapsed: true,
					items: [{ autogenerate: { directory: '12-mlops' } }],
				},
				{
					label: '13 · Scoping, system design and portfolio',
					collapsed: true,
					items: [{ autogenerate: { directory: '13-scoping' } }],
				},
				{
					label: 'R · Reference and practice hub',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
