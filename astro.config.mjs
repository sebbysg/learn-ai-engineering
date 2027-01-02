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
					collapsed: true,
					items: [{ autogenerate: { directory: '01-environment' } }],
				},
				{
					label: '2 · Python, environments and Git',
					collapsed: true,
					items: [{ autogenerate: { directory: '02-python-git' } }],
				},
				{
					label: '3 · Software engineering for AI',
					collapsed: true,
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
					label: 'System design case studies',
					collapsed: true,
					items: [
						{ label: 'How to approach any system design', slug: 'system-design' },
						{
							label: 'Classic systems',
							items: [
								{ label: 'URL shortener', slug: 'system-design/url-shortener' },
								{ label: 'Chat app', slug: 'system-design/chat' },
								{ label: 'Social news feed', slug: 'system-design/news-feed' },
								{ label: 'Checkout and payments', slug: 'system-design/checkout' },
								{ label: 'Ride-hailing', slug: 'system-design/ride-hailing' },
								{ label: 'Video streaming', slug: 'system-design/video-streaming' },
								{ label: 'Search and autocomplete', slug: 'system-design/search-autocomplete' },
								{ label: 'Notifications and job queues', slug: 'system-design/notifications' },
							],
						},
						{
							label: 'Data and ML systems',
							items: [
								{ label: 'Recommendation engine', slug: 'system-design/recommendation-engine' },
								{ label: 'Real-time fraud detection', slug: 'system-design/fraud-detection' },
								{ label: 'Data pipelines and feature store', slug: 'system-design/data-pipelines-feature-store' },
								{ label: 'ML platform', slug: 'system-design/ml-platform' },
							],
						},
						{
							label: 'LLM and AI systems',
							items: [
								{ label: 'Enterprise RAG knowledge assistant', slug: 'system-design/enterprise-rag' },
								{ label: 'Customer support agent', slug: 'system-design/support-agent' },
								{ label: 'LLM gateway', slug: 'system-design/llm-gateway' },
								{ label: 'Document processing pipeline', slug: 'system-design/document-processing' },
								{ label: 'Real-time voice assistant', slug: 'system-design/voice-assistant' },
								{ label: 'Agent platform', slug: 'system-design/agent-platform' },
								{ label: 'Multi-tenant AI SaaS', slug: 'system-design/multi-tenant-saas' },
							],
						},
					],
				},
				{
					label: 'Capstones',
					collapsed: true,
					items: [{ autogenerate: { directory: 'capstones' } }],
				},
				{
					label: 'R · Reference and practice hub',
					collapsed: true,
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
