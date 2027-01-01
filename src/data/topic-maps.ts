import type { MapNode } from '../components/interactive/topic-map';

export const ragMap: MapNode[] = [
	{
		label: 'Fundamentals',
		note: 'The pipeline taught in this module.',
		children: [
			{ label: 'Why retrieval is added at question time', href: '/08-rag/' },
			{ label: 'Clean, chunk, and keep a stable id', href: '/08-rag/ingestion-and-chunking/' },
			{ label: 'Embed with one model and retrieve top k', href: '/08-rag/retrieval-and-metrics/' },
			{ label: 'Recall@k, MRR and nDCG', href: '/08-rag/retrieval-and-metrics/' },
			{ label: 'Citations, refusals, and the RAG checks', href: '/08-rag/improving-rag/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{ label: 'Hybrid search: keywords plus vectors', href: '/08-rag/improving-rag/' },
			{ label: 'Cross-encoder reranking', href: '/08-rag/improving-rag/' },
			{ label: 'Parent-child retrieval', href: '/08-rag/ingestion-and-chunking/' },
			{
				label: 'Contextual retrieval',
				href: 'https://www.anthropic.com/research/contextual-retrieval',
				note: 'Add a short document context to each chunk before indexing.',
			},
			{
				label: 'Late-interaction retrievers',
				href: 'https://huggingface.co/blog/multi-vector-encoder',
				note: 'Keep token vectors and score with MaxSim, as in ColBERT-style models.',
			},
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Label evidence as text, not chunk ids', href: '/08-rag/ingestion-and-chunking/' },
			{ label: 'Diagnose retrieval misses separately from grounding failures', href: '/08-rag/improving-rag/' },
			{
				label: 'RAG evaluation metrics',
				href: 'https://docs.ragas.io/en/stable/',
				note: 'Faithfulness, context precision, and context recall.',
			},
			{
				label: 'Vector stores with metadata filters',
				href: 'https://qdrant.tech/documentation/',
				note: 'Filter before or during search, and check the store you actually run.',
			},
			{
				label: 'pgvector on Postgres',
				href: 'https://github.com/pgvector/pgvector',
				note: 'Useful when the documents already live beside relational data.',
			},
		],
	},
	{
		label: 'Out in the world',
		note: 'Current tools and research, checked against public pages in January 2027.',
		children: [
			{
				label: 'GraphRAG',
				href: 'https://microsoft.github.io/graphrag/',
				note: 'A knowledge graph and community summaries for questions that join facts across a corpus.',
			},
			{
				label: 'Agentic retrieval',
				href: 'https://www.anthropic.com/research/multi-agent-research-system',
				note: 'A loop that decides whether to search again, instead of one fixed top-k lookup.',
			},
			{
				label: 'Long context versus RAG',
				href: 'https://proceedings.mlr.press/v267/li25dv.html',
				note: 'LaRA finds no universal winner. The better choice depends on the model, the task, and the length.',
			},
			{
				label: 'Multimodal document retrieval',
				href: 'https://huggingface.co/blog/multi-vector-encoder',
				note: 'Late interaction is also used to match a text query to page images.',
			},
			{
				label: 'BGE-M3 embeddings',
				href: 'https://huggingface.co/BAAI/bge-m3',
				note: 'One open model family that can produce dense, sparse, and multi-vector representations.',
			},
			{
				label: 'Sentence Transformers',
				href: 'https://www.sbert.net/',
				note: 'A common library for embedding, reranking, and multi-vector retrieval.',
			},
			{
				label: 'LlamaIndex',
				href: 'https://developers.llamaindex.ai/python/framework/',
				note: 'A framework for ingestion, indexes, and query pipelines.',
			},
			{
				label: 'Haystack',
				href: 'https://docs.haystack.deepset.ai/',
				note: 'Pipelines for retrieval, routing, and generation.',
			},
		],
	},
];

export const nlpMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'Subword tokens and token ids', href: '/06-nlp-transformers/tokens-and-embeddings/' },
			{ label: 'Embeddings and cosine similarity', href: '/06-nlp-transformers/tokens-and-embeddings/' },
			{ label: 'Queries, keys, values and masks', href: '/06-nlp-transformers/attention-and-transformers/' },
			{ label: 'Pretraining, fine-tuning, and LoRA', href: '/06-nlp-transformers/training-and-adaptation/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{
				label: 'The Transformer paper',
				href: 'https://arxiv.org/abs/1706.03762',
				note: 'Attention Is All You Need.',
			},
			{
				label: 'Byte pair encoding',
				href: 'https://huggingface.co/docs/tokenizers/index',
				note: 'How current tokeniser libraries train and apply merges.',
			},
			{
				label: 'Rotary position embeddings',
				href: 'https://arxiv.org/abs/2104.09864',
				note: 'RoFormer: position by rotating queries and keys.',
			},
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Count tokens with the model’s own tokeniser', href: '/06-nlp-transformers/tokens-and-embeddings/' },
			{ label: 'Do not mix embedding spaces', href: '/06-nlp-transformers/tokens-and-embeddings/' },
			{
				label: 'MTEB leaderboard',
				href: 'https://huggingface.co/spaces/mteb/leaderboard',
				note: 'A public comparison of embedding models. Your task still needs its own check.',
			},
		],
	},
	{
		label: 'Out in the world',
		children: [
			{
				label: 'Sentence Transformers multi-vector models',
				href: 'https://huggingface.co/blog/multi-vector-encoder',
				note: 'Late interaction is now a first-class model type in that library.',
			},
			{
				label: 'Open embedding models',
				href: 'https://huggingface.co/BAAI/bge-m3',
				note: 'BGE-M3 is one widely used multilingual embedding model.',
			},
			{
				label: 'FlashAttention',
				href: 'https://arxiv.org/abs/2205.14135',
				note: 'An IO-aware attention implementation used to make long sequences practical.',
			},
		],
	},
];

export const llmMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'A call is stateless and metered', href: '/07-calling-llms/calls-cost-and-keys/' },
			{ label: 'Temperature and top-p', href: '/07-calling-llms/prompting/' },
			{ label: 'Schemas, retries, and model choice', href: '/07-calling-llms/reliable-output/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{
				label: 'Prompt caching',
				href: 'https://developers.openai.com/api/docs/guides/prompt-caching',
				note: 'A repeated prefix can be billed at a lower cached-input rate.',
			},
			{
				label: 'Structured outputs',
				href: 'https://developers.openai.com/api/docs/guides/structured-outputs',
				note: 'A supplied JSON schema can be enforced on supported models.',
			},
			{ label: 'Context engineering', href: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents' },
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Keep keys out of Git', href: '/07-calling-llms/calls-cost-and-keys/' },
			{ label: 'Retry transient errors only', href: '/07-calling-llms/reliable-output/' },
			{ label: 'Pin a dated model version', href: '/07-calling-llms/calls-cost-and-keys/' },
		],
	},
	{
		label: 'Out in the world',
		children: [
			{
				label: 'Provider structured-output docs',
				href: 'https://developers.openai.com/api/docs/guides/structured-outputs',
				note: 'Check the provider you actually call. JSON mode and schema enforcement are not the same.',
			},
			{
				label: 'Prompt caching guidance',
				href: 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching',
				note: 'Cache rules and minimum prefix lengths differ by provider and model.',
			},
			{
				label: 'GPT-6.3 Astra',
				href: 'https://openai.com/index/introducing-gpt-6-3-astra/',
				note: 'OpenAI flagship released in December 2026. The API name is gpt-6.3-astra.',
			},
			{
				label: 'Claude Opus 5.6 and Sonnet 5.6',
				href: 'https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6',
				note: 'Anthropic models released in December 2026. Thinking stays on for both.',
			},
			{
				label: 'Gemini Helium',
				href: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/',
				note: 'Google model released in December 2026 for high-volume and subagent work.',
			},
		],
	},
];

export const evalMap: MapNode[] = [
	{
		label: 'Fundamentals',
		children: [
			{ label: 'Golden sets, holdouts, and baselines', href: '/09-evaluation/golden-sets-and-checks/' },
			{ label: 'Error analysis and model judges', href: '/09-evaluation/error-analysis-and-judges/' },
			{ label: 'Benchmarks, overlap metrics, and release', href: '/09-evaluation/benchmarks-and-release/' },
		],
	},
	{
		label: 'Going deeper',
		children: [
			{
				label: 'LLM-as-judge guide',
				href: 'https://www.promptfoo.dev/docs/guides/llm-as-a-judge/',
				note: 'Calibrate a judge against labelled examples, then check a holdout.',
			},
			{
				label: 'Golden dataset practice',
				href: 'https://langfuse.com/resources/engineering/golden-dataset-evaluation',
				note: 'Curated cases, expected outputs, and checks that do not need a reference answer.',
			},
		],
	},
	{
		label: 'In production',
		children: [
			{ label: 'Report counts with every rate', href: '/09-evaluation/golden-sets-and-checks/' },
			{ label: 'Count unsafe errors separately', href: '/09-evaluation/benchmarks-and-release/' },
			{
				label: 'Ragas',
				href: 'https://docs.ragas.io/en/stable/',
				note: 'RAG metrics such as faithfulness and context recall.',
			},
		],
	},
	{
		label: 'Out in the world',
		children: [
			{ label: 'DeepEval', href: 'https://deepeval.com/docs/getting-started', note: 'Metric library with model-graded checks.' },
			{ label: 'Promptfoo', href: 'https://www.promptfoo.dev/docs/intro/', note: 'Config-driven evals and red-team style checks.' },
			{
				label: 'Judging LLM-as-a-judge',
				href: 'https://arxiv.org/abs/2306.05685',
				note: 'MT-Bench and Chatbot Arena discuss agreement and judge bias.',
			},
		],
	},
];
