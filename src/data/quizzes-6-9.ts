import type { LessonQuiz, QuizQuestion } from '../components/interactive/types';

function choice(id: string, prompt: string, answer: string, choices: [string, string, string][]): QuizQuestion {
	return { id, kind: 'choice', prompt, answer, choices: choices.map(([choiceId, text, why]) => ({ id: choiceId, text, why })) };
}

function fill(id: string, prompt: string, accept: string[], whyRight: string, whyWrong: string): QuizQuestion {
	return { id, kind: 'fill', prompt, accept, whyRight, whyWrong };
}

export const quizzes69: LessonQuiz[] = [
	{
		pageId: '06-nlp-transformers',
		href: '/06-nlp-transformers/',
		title: 'NLP and how transformers work',
		questions: [
			choice('m6-index-1', 'What does a language model actually receive?', 'b', [
				['a', 'The raw sentence as letters only', 'The model receives integers produced by a tokeniser.'],
				['b', 'Integers, which become vectors', 'Tokens become ids, and ids become vectors.'],
				['c', 'A database row', 'Retrieval is a later module. This module is about the model input.'],
			]),
			fill('m6-index-2', 'Which later module uses embeddings to search documents?', ['8', 'module 8'], 'Retrieval-augmented generation is module 8.', 'Search over document vectors is module 8.'),
			choice('m6-index-3', 'A long context fills GPU memory during generation. Which idea from this module is involved?', 'a', [
				['a', 'The KV cache stores past keys and values', 'The cache grows with tokens, layers, and heads.'],
				['b', 'Git staging', 'Memory growth here is about attention state, not Git.'],
				['c', 'A CSV header', 'The memory cost comes from the model, not the file format.'],
			]),
		],
	},
	{
		pageId: '06-nlp-transformers/tokens-and-embeddings',
		href: '/06-nlp-transformers/tokens-and-embeddings/',
		title: 'Tokens and embeddings',
		questions: [
			choice('m6-tok-1', 'Why is a token id not a meaning?', 'c', [
				['a', 'Ids are always negative', 'Ids are indexes. Neighbouring ids are not related words.'],
				['b', 'Ids store the embedding already', 'Meaning arrives with the embedding, not the id.'],
				['c', 'An id is only an index into the vocabulary', 'Nearby ids are not nearby meanings.'],
			]),
			fill('m6-tok-2', 'Which similarity measure looks only at the angle between vectors?', ['cosine', 'cosine similarity'], 'Cosine ignores length and looks at direction.', 'The angle-only measure is cosine.'),
			choice('m6-tok-3', 'Can you compare vectors from two different embedding models if they have the same length?', 'a', [
				['a', 'No. Each model builds its own space', 'A cosine across spaces is meaningless and raises no error.'],
				['b', 'Yes, length is the only requirement', 'Same length does not mean the same space.'],
				['c', 'Yes, after lower-casing both texts', 'Lower-casing does not align two model spaces.'],
			]),
		],
	},
	{
		pageId: '06-nlp-transformers/attention-and-transformers',
		href: '/06-nlp-transformers/attention-and-transformers/',
		title: 'Attention and transformer blocks',
		questions: [
			choice('m6-att-1', 'What does a query represent?', 'b', [
				['a', 'The token the model will print', 'The query is what this token is looking for.'],
				['b', 'What this token is looking for', 'Keys are what other tokens offer. Values are what they pass on.'],
				['c', 'The learning rate', 'The learning rate is a training setting, not an attention vector.'],
			]),
			fill('m6-att-2', 'What mask stops a decoder position from seeing later tokens?', ['causal mask', 'causal', 'triangular mask'], 'A causal or triangular mask blocks future tokens.', 'The decoder uses a causal mask.'),
			choice('m6-att-3', 'Why divide attention scores by the square root of the key dimension?', 'a', [
				['a', 'So scores do not grow so large that softmax saturates', 'The scale keeps the softmax from becoming a hard max too early.'],
				['b', 'To delete the value vectors', 'Values are still mixed after the weights are formed.'],
				['c', 'To remove the need for position information', 'Position still has to be added separately.'],
			]),
		],
	},
	{
		pageId: '06-nlp-transformers/training-and-adaptation',
		href: '/06-nlp-transformers/training-and-adaptation/',
		title: 'Training, fine-tuning and alignment',
		questions: [
			choice('m6-tr-1', 'A policy changes every week and answers must cite the current document. What is the first choice?', 'c', [
				['a', 'Full fine-tuning every week', 'Weights trained last week are already stale.'],
				['b', 'A longer system prompt with last month’s policy', 'The current document should be retrieved, not memorised from an old prompt.'],
				['c', 'Retrieval', 'The current text can be swapped without retraining.'],
			]),
			fill('m6-tr-2', 'LoRA with rank 8 on a 4096 by 4096 matrix trains how many parameters? Use the formula r × (d + k).', ['65536', '65,536'], '8 × (4096 + 4096) = 65,536.', 'The count is 65,536.'),
			choice('m6-tr-3', 'What does preference tuning try to do?', 'b', [
				['a', 'Predict the next token on raw web text only', 'That is pretraining. Preference tuning uses preferred and rejected answers.'],
				['b', 'Push the model towards answers people prefer', 'RLHF and DPO are two ways to do that.'],
				['c', 'Replace the tokeniser', 'Preference tuning changes behaviour, not the tokeniser.'],
			]),
		],
	},
	{
		pageId: '06-nlp-transformers/self-check',
		href: '/06-nlp-transformers/self-check/',
		title: 'Self-check: NLP and transformers',
		questions: [
			choice('m6-sc-1', 'You need one vector per article for later search. Encoder or decoder?', 'a', [
				['a', 'An encoder-only embedding model', 'It produces a vector you can store and compare.'],
				['b', 'A decoder, because search writes new text', 'A decoder writes the answer after search has found the articles.'],
				['c', 'Neither, because articles cannot be embedded', 'Articles can be embedded. The encoder is the usual tool.'],
			]),
			fill('m6-sc-2', 'Two vectors point the same way, but one is longer. Which measure ranks them equal: cosine or dot product?', ['cosine'], 'Cosine looks only at the angle.', 'Cosine ranks them equal.'),
			choice('m6-sc-3', 'Why can the same message cost more in another language?', 'b', [
				['a', 'Other languages have no tokens', 'They are split into tokens too, often more of them.'],
				['b', 'The tokeniser may split that script into more pieces', 'Cost and context limits count tokens.'],
				['c', 'Billing counts sentences, not tokens', 'Billing counts tokens.'],
			]),
		],
	},
	{
		pageId: '06-nlp-transformers/topic-map',
		href: '/06-nlp-transformers/topic-map/',
		title: 'Topic map: NLP and transformers',
		questions: [
			choice('m6-map-1', 'What is the last depth level on a topic map?', 'c', [
				['a', 'Fundamentals only', 'The map has four levels. The last one looks outward.'],
				['b', 'A list of quiz scores', 'The map is a topic outline, not a scoreboard.'],
				['c', 'Out in the world', 'That level covers current tools, techniques, and research.'],
			]),
			fill('m6-map-2', 'Which level comes first: Fundamentals or Going deeper?', ['Fundamentals', 'fundamentals'], 'Fundamentals is the first level.', 'Start with Fundamentals.'),
			choice('m6-map-3', 'A map node that names a lesson on this site should:', 'a', [
				['a', 'Link to that lesson', 'Taught topics link back to the lesson that covers them.'],
				['b', 'Link only to a search engine', 'Site lessons have their own pages.'],
				['c', 'Hide the lesson title', 'The node should name the topic and link to it.'],
			]),
		],
	},
	{
		pageId: '07-calling-llms',
		href: '/07-calling-llms/',
		title: 'Calling LLMs',
		questions: [
			choice('m7-index-1', 'Which four properties does this module ask you to design for?', 'b', [
				['a', 'Fast, free, offline, and silent', 'The module names forgetful, metered, probabilistic, and sometimes failing.'],
				['b', 'Forgetful, metered, probabilistic, and sometimes failing', 'Those four properties shape the code around a call.'],
				['c', 'Only the choice of font', 'The call itself is the subject.'],
			]),
			fill('m7-index-2', 'Which module covers tokens and context limits before this one?', ['6', 'module 6'], 'Tokens are taught in module 6.', 'Module 6 covers tokens.'),
			choice('m7-index-3', 'When must the model answer from your documents, which module adds retrieval?', 'a', [
				['a', 'Module 8', 'Retrieval-augmented generation is module 8.'],
				['b', 'Module 1', 'Module 1 is the developer environment.'],
				['c', 'Module 4', 'Module 4 is tabular machine learning.'],
			]),
		],
	},
	{
		pageId: '07-calling-llms/calls-cost-and-keys',
		href: '/07-calling-llms/calls-cost-and-keys/',
		title: 'Calls, tokens, cost and API keys',
		questions: [
			choice('m7-call-1', 'Why does a ten-turn chat cost more than ten separate one-turn calls?', 'c', [
				['a', 'The model charges a conversation fee unrelated to tokens', 'The extra cost comes from resent history.'],
				['b', 'Output tokens are free after the first turn', 'Output is still billed. Input grows because history is resent.'],
				['c', 'Each turn resends the earlier turns', 'Input tokens grow through the conversation.'],
			]),
			fill('m7-call-2', 'Where should an API key live on a laptop project? Name the file that Git should ignore.', ['.env'], 'Keep the key in .env and add .env to .gitignore.', 'The ignored file is .env.'),
			choice('m7-call-3', 'You put today’s date as the first line of the system prompt. What happens to prompt caching?', 'a', [
				['a', 'The prefix changes, so the stable text after it is not cached', 'Caching needs an identical prefix from the first token.'],
				['b', 'Caching gets stronger', 'A changing first line breaks the shared prefix.'],
				['c', 'The key is rotated automatically', 'Caching is about the prompt prefix, not the key.'],
			]),
		],
	},
	{
		pageId: '07-calling-llms/prompting',
		href: '/07-calling-llms/prompting/',
		title: 'Prompting and choosing the next token',
		questions: [
			choice('m7-pr-1', 'What does a lower temperature do?', 'b', [
				['a', 'It makes rare tokens more likely', 'Lower temperature makes the top choice dominate.'],
				['b', 'It makes the top choice dominate', 'Use a low temperature for extraction and classification.'],
				['c', 'It deletes the prompt', 'Temperature changes decoding, not the prompt text.'],
			]),
			fill('m7-pr-2', 'Which decoding rule keeps the smallest set of tokens whose probabilities add up to p?', ['top-p', 'top p', 'nucleus'], 'Top-p, also called nucleus sampling, keeps that smallest set.', 'The rule is top-p.'),
			choice('m7-pr-3', 'Why measure a prompt over several runs?', 'a', [
				['a', 'Users see individual runs, including the bad ones', 'The worst run matters as well as the average.'],
				['b', 'One run is always identical to the next', 'A close choice can still flip.'],
				['c', 'Several runs remove the need for a labelled set', 'You still need a fixed labelled set.'],
			]),
		],
	},
	{
		pageId: '07-calling-llms/reliable-output',
		href: '/07-calling-llms/reliable-output/',
		title: 'Structured output, retries and choosing a model',
		questions: [
			choice('m7-rel-1', 'JSON mode guarantees:', 'c', [
				['a', 'Every business rule', 'Business rules still belong in code.'],
				['b', 'That optional facts were present in the input', 'A required field can force the model to invent a value.'],
				['c', 'Valid JSON, while field names and types can still drift', 'An enforced schema is what checks fields and types.'],
			]),
			fill('m7-rel-2', 'Which HTTP status should you retry after waiting: 429 or 400?', ['429'], 'Retry 429. Do not retry 400 unchanged.', 'Retry 429.'),
			choice('m7-rel-3', 'A business rule fails because a claim is over the limit. What should you not do?', 'b', [
				['a', 'Send the case to a person or to ordinary code', 'Policy decisions should leave the model.'],
				['b', 'Ask the model to rewrite the request so the check passes', 'The model may change the user’s request to satisfy the rule.'],
				['c', 'Record the failure', 'Recording the failure is fine. Rewriting the request is not.'],
			]),
		],
	},
	{
		pageId: '07-calling-llms/self-check',
		href: '/07-calling-llms/self-check/',
		title: 'Self-check: calling LLMs',
		questions: [
			choice('m7-sc-1', 'Why prove a task on a strong model before shopping for a cheaper one?', 'a', [
				['a', 'If the strong model fails, the prompt or the task is the problem', 'A failure on a small model alone sends you tuning the wrong thing.'],
				['b', 'Strong models never fail', 'They can fail. That failure is informative.'],
				['c', 'Cheaper models cannot be measured', 'They can. The order of the check is the point.'],
			]),
			fill('m7-sc-2', 'A schema requires an end date, but the request only says “from 3 March”. Should the field be required or optional?', ['optional'], 'Make it optional so the model does not invent a date.', 'The field should be optional.'),
			choice('m7-sc-3', 'Your code retries 4 times and the client library retries twice. What can one user action become?', 'c', [
				['a', 'One request', 'Nested retries multiply.'],
				['b', 'Zero requests', 'The retries still send requests.'],
				['c', '12 model requests', '4 times 3 attempts, if the library’s two retries mean three attempts. Set one layer to zero.'],
			]),
		],
	},
	{
		pageId: '07-calling-llms/topic-map',
		href: '/07-calling-llms/topic-map/',
		title: 'Topic map: calling LLMs',
		questions: [
			choice('m7-map-1', 'Where do production habits such as pinning a model version sit on the map?', 'b', [
				['a', 'Only in Fundamentals', 'Pinning a version is listed under In production.'],
				['b', 'In production', 'That level is about running the call safely.'],
				['c', 'They are not on the map', 'The map includes production habits.'],
			]),
			fill('m7-map-2', 'Name the map level that covers current provider docs and newer techniques.', ['Out in the world', 'out in the world'], 'Out in the world is the outward-looking level.', 'That level is Out in the world.'),
			choice('m7-map-3', 'Why do the outward links go to public pages?', 'a', [
				['a', 'So you can check the current docs yourself', 'Provider rules change. The public page is the source.'],
				['b', 'Because the lessons have no pages', 'The lessons are linked from the earlier levels.'],
				['c', 'To hide the lesson links', 'Lesson links stay on the map.'],
			]),
		],
	},
	{
		pageId: '08-rag',
		href: '/08-rag/',
		title: 'Retrieval-augmented generation',
		questions: [
			choice('m8-index-1', 'If retrieval misses the evidence, what can a better prompt do?', 'c', [
				['a', 'Invent the missing private fact reliably', 'A prompt cannot invent evidence that was never retrieved.'],
				['b', 'Repair the vector store', 'The miss has to be fixed in retrieval or ingestion.'],
				['c', 'It cannot supply the missing evidence', 'Measure retrieval and generation separately.'],
			]),
			fill('m8-index-2', 'RAG joins which two systems?', ['retrieval and generation', 'retrieval, generation'], 'Retrieval finds passages. Generation writes from them.', 'The two halves are retrieval and generation.'),
			choice('m8-index-3', 'Why can RAG answers change when the documents change?', 'a', [
				['a', 'The text is added at question time, without retraining', 'Updating the documents can update the answer.'],
				['b', 'The model retrains on every question', 'RAG does not retrain the model for each question.'],
				['c', 'Citations rewrite the weights', 'Citations point at passages. They do not edit weights.'],
			]),
		],
	},
	{
		pageId: '08-rag/ingestion-and-chunking',
		href: '/08-rag/ingestion-and-chunking/',
		title: 'Ingestion and chunking',
		questions: [
			choice('m8-in-1', 'Why label evidence as text rather than chunk ids?', 'b', [
				['a', 'Chunk ids never change', 'Chunk ids change when you re-chunk.'],
				['b', 'A sentence label stays valid after the split changes', 'The sentence still says what must be retrieved.'],
				['c', 'Text labels train the embedding model', 'The label is for evaluation, not for training.'],
			]),
			fill('m8-in-2', 'What should you split on first when a document has sections?', ['headings', 'heading'], 'Split on headings first, then split long sections by size.', 'Split on headings first.'),
			choice('m8-in-3', 'What does overlap do to Recall@1?', 'c', [
				['a', 'It always raises Recall@1 to 1', 'Overlap can make Recall@1 harder to read.'],
				['b', 'It has no effect on metrics', 'Duplicated evidence changes the metric.'],
				['c', 'If the evidence sits in two overlapping chunks, Recall@1 may be capped', 'A question can fail to score above 0.5 at k = 1.'],
			]),
		],
	},
	{
		pageId: '08-rag/retrieval-and-metrics',
		href: '/08-rag/retrieval-and-metrics/',
		title: 'Vector search and retrieval metrics',
		questions: [
			choice('m8-ret-1', 'Which model must embed the question?', 'a', [
				['a', 'The same model that embedded the chunks', 'A different model builds a different space.'],
				['b', 'Any model with the same vector length', 'Length alone does not make the spaces comparable.'],
				['c', 'The generation model only', 'Search needs the embedding model used for the index.'],
			]),
			fill('m8-ret-2', 'Two relevant chunks exist. One is in the top 3. What is Recall@3?', ['0.5', '1/2'], 'Recall@3 = 1/2 = 0.5.', 'Recall@3 is 0.5.'),
			choice('m8-ret-3', 'What does MRR care about?', 'b', [
				['a', 'Every relevant chunk equally', 'MRR uses the rank of the first relevant chunk.'],
				['b', 'How high the first relevant chunk appears', 'Later relevant chunks do not change MRR.'],
				['c', 'Only the generation cost', 'MRR is a retrieval metric.'],
			]),
		],
	},
	{
		pageId: '08-rag/improving-rag',
		href: '/08-rag/improving-rag/',
		title: 'Reranking, hybrid search and diagnosing answers',
		questions: [
			choice('m8-imp-1', 'The right passage is in the top 10 but usually at rank 8. What matches that symptom?', 'c', [
				['a', 'Rebuild the whole index with smaller chunks first', 'Coverage is already there. The order is the problem.'],
				['b', 'Ignore retrieval and raise temperature', 'The symptom is a ranking problem.'],
				['c', 'Rerank the short list', 'A cross-encoder can reorder a short list.'],
			]),
			fill('m8-imp-2', 'A question about form code HR-27B retrieves other forms. What should you add?', ['hybrid search', 'keyword search', 'BM25'], 'Keyword search can match the exact code that embeddings blur.', 'Add hybrid or keyword search.'),
			choice('m8-imp-3', 'The retrieved chunk says 3 days. The answer says 5 days. Which half failed?', 'a', [
				['a', 'Generation', 'Retrieval found the evidence, and the answer changed the fact.'],
				['b', 'Ingestion, because the chunk was missing', 'The chunk was retrieved, so the evidence was present.'],
				['c', 'The citation id check only', 'The fact itself changed. That is a grounding failure.'],
			]),
		],
	},
	{
		pageId: '08-rag/self-check',
		href: '/08-rag/self-check/',
		title: 'Self-check: retrieval-augmented generation',
		questions: [
			choice('m8-sc-1', 'Why is a citation check not the same as a faithfulness check?', 'b', [
				['a', 'Citations are never useful', 'A citation check is useful and still incomplete.'],
				['b', 'A model can cite a real chunk and still misstate it', 'Faithfulness asks whether the chunk supports the claim.'],
				['c', 'Faithfulness only counts tokens', 'Faithfulness is about support for the claim.'],
			]),
			fill('m8-sc-2', 'The evidence never appears even at k = 20. Is that mainly a ranking problem or a coverage problem?', ['coverage', 'coverage problem'], 'If the evidence never appears, no reranker can repair that.', 'It is a coverage problem.'),
			choice('m8-sc-3', 'A refusal on an unanswerable question should be scored as:', 'a', [
				['a', 'A correct result', 'If the handbook does not contain the answer, refusing is right.'],
				['b', 'Always a failure', 'A fluent invented answer would be the failure.'],
				['c', 'A retrieval metric only', 'The refusal is part of answer quality too.'],
			]),
		],
	},
	{
		pageId: '08-rag/topic-map',
		href: '/08-rag/topic-map/',
		title: 'Topic map: retrieval-augmented generation',
		questions: [
			choice('m8-map-1', 'Where does GraphRAG sit on this map?', 'c', [
				['a', 'Fundamentals', 'The fundamentals are the pipeline taught in the module.'],
				['b', 'It is not listed', 'GraphRAG is on the outward level.'],
				['c', 'Out in the world', 'It is a current alternative index type for join-the-dots questions.'],
			]),
			fill('m8-map-2', 'Which level includes hybrid search and reranking?', ['Going deeper', 'going deeper'], 'Those techniques sit under Going deeper.', 'The level is Going deeper.'),
			choice('m8-map-3', 'Why does the long-context note say there is no universal winner against RAG?', 'a', [
				['a', 'The better choice depends on the model, the task, and the length', 'Public comparisons find the trade-off depends on those factors.'],
				['b', 'Long context has replaced retrieval everywhere', 'The comparison is not one-sided.'],
				['c', 'RAG cannot be evaluated', 'RAG is evaluated with retrieval and answer checks.'],
			]),
		],
	},
	{
		pageId: '09-evaluation',
		href: '/09-evaluation/',
		title: 'Evaluating AI systems',
		questions: [
			choice('m9-index-1', 'When does a score become a useful claim?', 'b', [
				['a', 'As soon as it is a percentage', 'A percentage needs a comparison, a fair test, and counts.'],
				['b', 'Next to a baseline, on data you did not tune on, with counts', 'Those conditions are what make the number readable.'],
				['c', 'Only if a public benchmark agrees', 'Your labelled set decides the task you care about.'],
			]),
			fill('m9-index-2', 'Which module’s retrieval metrics are one kind of check used here?', ['8', 'module 8'], 'Retrieval metrics come from module 8.', 'Module 8 covers retrieval metrics.'),
			choice('m9-index-3', 'What do agents add to evaluation in the next module?', 'a', [
				['a', 'Whole trajectories, not only a final answer', 'Module 10 evaluates the path as well as the result.'],
				['b', 'A ban on golden sets', 'Golden sets still matter.'],
				['c', 'A requirement to skip holdouts', 'Holdouts still matter.'],
			]),
		],
	},
	{
		pageId: '09-evaluation/golden-sets-and-checks',
		href: '/09-evaluation/golden-sets-and-checks/',
		title: 'Golden sets and checks',
		questions: [
			choice('m9-gold-1', 'You looked at the holdout, changed the prompt, and ran it again. What do you now have?', 'c', [
				['a', 'A stronger holdout', 'Tuning on it means it is no longer a holdout.'],
				['b', 'A public benchmark', 'It is still your own set, now used for development.'],
				['c', 'A second development set', 'You need a fresh holdout for an honest final number.'],
			]),
			fill('m9-gold-2', 'On 20 questions, a bot scores 70%. How many points is each question worth?', ['5', '5 points'], 'Each question is worth 5 points.', 'Each question is worth 5 points.'),
			choice('m9-gold-3', 'Where should expected answers come from?', 'a', [
				['a', 'The source document or a person who owns the policy', 'A figure copied from the system makes the check circular.'],
				['b', 'The system’s own previous output', 'That cannot catch the system repeating its own mistake.'],
				['c', 'A random sentence', 'The expected answer has to be grounded.'],
			]),
		],
	},
	{
		pageId: '09-evaluation/error-analysis-and-judges',
		href: '/09-evaluation/error-analysis-and-judges/',
		title: 'Error analysis and model judges',
		questions: [
			choice('m9-err-1', 'Why start failure categories from notes rather than a list prepared in advance?', 'b', [
				['a', 'Prepared lists are always complete', 'A prepared list finds only what it names.'],
				['b', 'New kinds of failure otherwise get forced into the wrong box', 'Notes first let the real modes appear.'],
				['c', 'Notes replace the need to count failures', 'After grouping, you still count the modes.'],
			]),
			fill('m9-err-2', 'In the worked example, which judge is safer when a missed failure is costly: A or B?', ['B', 'judge B'], 'Judge B catches more of the answers people failed.', 'Judge B is the safer choice.'),
			choice('m9-err-3', 'What should a judge not be expected to beat?', 'a', [
				['a', 'How often two people agree', 'Human agreement is the ceiling.'],
				['b', 'A random coin', 'A useful judge should beat chance. The ceiling is human agreement.'],
				['c', 'The training loss', 'Judge quality is measured against labels, not training loss.'],
			]),
		],
	},
	{
		pageId: '09-evaluation/benchmarks-and-release',
		href: '/09-evaluation/benchmarks-and-release/',
		title: 'Benchmarks, text metrics and release decisions',
		questions: [
			choice('m9-ben-1', 'A public benchmark ranks a model first. Why might it still lose on your task?', 'c', [
				['a', 'Public benchmarks always match private tasks', 'They may not resemble your inputs, language, or format.'],
				['b', 'Benchmarks cannot be run twice', 'The issue is fit, leakage, and saturation.'],
				['c', 'The benchmark may not resemble your task, and it may have leaked into training', 'Your labelled set decides.'],
			]),
			fill('m9-ben-2', 'Do BLEU and ROUGE measure meaning or wording overlap?', ['wording', 'wording overlap', 'overlap'], 'Overlap metrics measure wording, not meaning.', 'They measure wording overlap.'),
			choice('m9-ben-3', 'Why is “92% accuracy” not enough to approve automation?', 'b', [
				['a', 'Accuracy can never be computed', 'It can be computed and still hide the costly errors.'],
				['b', 'It does not say which errors make up the other 8%', 'Unsafe errors need their own count.'],
				['c', 'Release decisions ignore holdout results', 'Holdout results and unsafe-error counts are exactly what the decision needs.'],
			]),
		],
	},
	{
		pageId: '09-evaluation/self-check',
		href: '/09-evaluation/self-check/',
		title: 'Self-check: evaluating AI systems',
		questions: [
			choice('m9-sc-1', 'A stable overall score can hide what?', 'a', [
				['a', 'One slice getting worse', 'Look at slices before you believe the average.'],
				['b', 'The number of files in the repo', 'The hidden problem is a slice of cases.'],
				['c', 'The learning rate', 'This module is about evaluation, not the optimiser.'],
			]),
			fill('m9-sc-2', 'If judge verdicts differ by one answer between runs, what is that difference called?', ['variance', 'noise'], 'That difference is variance. Re-running until the number looks right tunes to noise.', 'It is variance.'),
			choice('m9-sc-3', 'A refusal counter matches one exact string. What can it miss?', 'c', [
				['a', 'Nothing, because refusals always use one sentence', 'Honest refusals can be worded differently.'],
				['b', 'Only network errors', 'The miss is about wording, not the network.'],
				['c', 'An honest refusal written in other words', 'The counter should allow the meaning, not one string.'],
			]),
		],
	},
	{
		pageId: '09-evaluation/topic-map',
		href: '/09-evaluation/topic-map/',
		title: 'Topic map: evaluating AI systems',
		questions: [
			choice('m9-map-1', 'Where do Ragas and similar metric libraries sit?', 'b', [
				['a', 'Only as a replacement for a golden set', 'A library still needs labelled cases and a fair split.'],
				['b', 'Under In production and Out in the world, as tools that compute known checks', 'The ideas come first. The libraries automate some of them.'],
				['c', 'They are banned from the map', 'The map includes current evaluation tools.'],
			]),
			fill('m9-map-2', 'Which level links back to the golden-set lesson?', ['Fundamentals', 'fundamentals'], 'The golden-set lesson is a fundamental.', 'That level is Fundamentals.'),
			choice('m9-map-3', 'Why calibrate a model judge before trusting it in a pipeline?', 'a', [
				['a', 'Judges are noisy and can be biased', 'Agreement with people, including on failed answers, is the check.'],
				['b', 'A judge never needs labels', 'Calibration uses human labels.'],
				['c', 'Judges replace the holdout', 'The holdout is still required for a release number.'],
			]),
		],
	},
];
