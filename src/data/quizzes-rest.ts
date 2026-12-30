import type { LessonQuiz, QuizQuestion } from '../components/interactive/types';

function choice(id: string, prompt: string, answer: string, choices: [string, string, string][]): QuizQuestion {
	return { id, kind: 'choice', prompt, answer, choices: choices.map(([choiceId, text, why]) => ({ id: choiceId, text, why })) };
}
function fill(id: string, prompt: string, accept: string[], whyRight: string, whyWrong: string): QuizQuestion {
	return { id, kind: 'fill', prompt, accept, whyRight, whyWrong };
}
function q(pageId: string, title: string, questions: QuizQuestion[]): LessonQuiz {
	return { pageId, href: pageId === 'index' ? '/' : `/${pageId}/`, title, questions };
}

export const quizzesRest: LessonQuiz[] = [
	q('topic-maps', 'Topic maps', [
		choice('maps-1', 'How many levels does each topic map use?', 'b', [
			['a', 'Two', 'Each map has four levels.'],
			['b', 'Four', 'Fundamentals, Going deeper, In production, and Out in the world.'],
			['c', 'Ten', 'The map has four levels.'],
		]),
		fill('maps-2', 'Which level links to current public sources?', ['Out in the world', 'out in the world'], 'Out in the world is the last level.', 'Out in the world.'),
		choice('maps-3', 'A lesson link on a topic map should:', 'a', [
			['a', 'Stay on this site', 'Lesson links point at the module pages.'],
			['b', 'Open a private file', 'The maps use site lessons and public sources.'],
			['c', 'Hide the lesson name', 'The node names the topic.'],
		]),
	]),

	q('10-agents', 'Agents and tool use', [
		choice('m10-i1', 'Who decides whether a requested tool call actually runs?', 'b', [
			['a', 'The model, because it wrote the call', 'The model proposes. The harness decides.'],
			['b', 'The harness', 'The harness validates, checks permission, and then runs or refuses the tool.'],
			['c', 'The tool description alone', 'The description is sent to the model. The function itself is not.'],
		]),
		fill('10-i2', 'An agent is a loop. What does the model propose each time?', ['the next step', 'next step'], 'The model proposes the next step. The harness decides what runs.', 'The model proposes the next step.'),
		choice('m10-i3', 'Why do cost habits from calling a model matter more in an agent?', 'a', [
			['a', 'Each loop step resends a growing history', 'Cost grows with the number of steps.'],
			['b', 'Agents do not use tokens', 'Agent calls still spend tokens.'],
			['c', 'Tools are free', 'Tool calls add steps and cost.'],
		]),
	]),
	q('10-agents/workflow-or-agent', 'Workflow or agent', [
		choice('m10-w1', 'Who chooses the next step in a workflow?', 'c', [
			['a', 'The model', 'In a workflow, code chooses the next step.'],
			['b', 'The user on every step', 'The path is fixed in code.'],
			['c', 'Code', 'An agent lets the model choose the next step.'],
		]),
		fill('m10-w2', 'When the steps are known in advance, which is usually cheaper and easier to test: a workflow or an agent?', ['workflow', 'a workflow'], 'A workflow is cheaper and easier to test when the path is known.', 'Choose a workflow when the steps are known.'),
		choice('m10-w3', 'A leave workflow never looks up the employee record. What is the first fix?', 'a', [
			['a', 'Add the record lookup if every question needs it', 'A missing lookup is a design fix, not automatically a reason for an agent.'],
			['b', 'Raise the temperature', 'The record never reaches the model. Sampling will not fetch it.'],
			['c', 'Hide the failure in the prompt', 'The workflow still lacks the record.'],
		]),
	]),
	q('10-agents/tools-loop-and-stopping', 'Tools, the loop and stopping rules', [
		choice('m10-t1', 'Why must every tool call get a result, even an error?', 'b', [
			['a', 'So the bill is higher', 'The next request expects one result per call id.'],
			['b', 'Otherwise the next model request is malformed', 'A missing result loses track of what happened.'],
			['c', 'Errors should be hidden', 'An error result is still a result.'],
		]),
		fill('m10-t2', 'A cap of 20 steps is a safety net. What kind of rule checks progress after each step?', ['stopping rule', 'progress monitor', 'stopping'], 'A stopping rule checks caps and progress. A bare step cap is only a safety net.', 'Use a stopping rule or progress monitor.'),
		choice('m10-t3', 'A run stops because the budget is exhausted. How should it be labelled?', 'c', [
			['a', 'completed', 'The task did not finish.'],
			['b', 'success, if a wrap-up sentence was shown', 'A wrap-up does not change the status.'],
			['c', 'budget exhausted', 'The status stays budget exhausted, not completed.'],
		]),
	]),
	q('10-agents/context-memory-architectures', 'Context, memory and architectures', [
		choice('m10-c1', 'What can windowing silently drop?', 'a', [
			['a', 'A constraint the user stated many turns ago', 'Keeping the last few turns can lose an earlier constraint.'],
			['b', 'The current user message', 'Windowing keeps recent turns.'],
			['c', 'The model name', 'The risk is lost conversation constraints.'],
		]),
		fill('m10-c2', 'When a stored memory disagrees with a fresh tool result, which wins?', ['the tool', 'tool'], 'The tool wins. A memory records what was true when it was written.', 'The tool wins.'),
		choice('m10-c3', 'When should you prefer a router over a handoff?', 'b', [
			['a', 'When no reason should be logged', 'A router returns a decision and a reason.'],
			['b', 'When some categories must go to a person', 'The router can send those categories onward with a logged reason.'],
			['c', 'When the task has no categories', 'A router needs categories.'],
		]),
	]),
	q('10-agents/self-check', 'Self-check: agents and tool use', [
		choice('m10-s1', 'A user types that they are someone’s manager. What should stop a private lookup?', 'c', [
			['a', 'The politeness of the message', 'Permission comes from the session.'],
			['b', 'The model’s confidence', 'A typed claim does not change the session.'],
			['c', 'A permission check against the logged-in session', 'The session identity is what the check uses.'],
		]),
		fill('m10-s2', 'A wrap-up answer after a budget stop should not be labelled what?', ['completed', 'complete'], 'The run did not finish the task.', 'Do not label it completed.'),
		choice('m10-s3', 'Sub-agents found every fact, but the final answer missed a required check. Where was the failure?', 'a', [
			['a', 'In the lead’s task description', 'A sub-agent only knows what its task says.'],
			['b', 'In the GPU driver', 'The missing check was never asked for.'],
			['c', 'In the user’s browser', 'This is an architecture failure in the task split.'],
		]),
	]),
	q('10-agents/topic-map', 'Topic map: agents and tool use', [
		choice('m10-m1', 'Where does MCP sit on this map?', 'b', [
			['a', 'Only as a replacement for the harness', 'MCP connects tools. The harness still checks permission.'],
			['b', 'Out in the world, as a current way to connect tools', 'The map links the public MCP architecture docs.'],
			['c', 'It is not listed', 'MCP is on the outward level.'],
		]),
		fill('m10-m2', 'Which level links to the lesson on stopping rules?', ['Fundamentals', 'fundamentals'], 'The loop lesson is a fundamental.', 'Fundamentals.'),
		choice('m10-m3', 'Why does the map separate workflows from agents?', 'a', [
			['a', 'The choice of who picks the next step changes cost and testing', 'That distinction is the first design decision in the module.'],
			['b', 'Agents cannot use tools', 'Agents use tools. Workflows can too, on a fixed path.'],
			['c', 'Workflows never call a model', 'A workflow can include model calls in a fixed sequence.'],
		]),
	]),
	q('11-safety-observability', 'Safety, observability and cost', [
		choice('m11-i1', 'Who decides what an application is allowed to do?', 'b', [
			['a', 'The model, if the prompt is firm', 'Application code decides.'],
			['b', 'Application code', 'The model only proposes.'],
			['c', 'The trace viewer', 'Traces help investigation. They do not grant permission.'],
		]),
		fill('m11-i2', 'Name one of the three duties of the application code: safety, observability, or ...', ['cost', 'cost control'], 'Safety, observability, and cost control belong to the application.', 'The third duty is cost control.'),
		choice('m11-i3', 'Can a trace replace a permission check?', 'c', [
			['a', 'Yes, if the trace is complete', 'Observability investigates. It does not prevent.'],
			['b', 'Yes, after sampling', 'A missing trace does not mean nothing went wrong.'],
			['c', 'No', 'Permission checks still have to run.'],
		]),
	]),
	q('11-safety-observability/injection-and-permissions', 'Injection and permissions', [
		choice('m11-p1', 'Why is a keyword filter not a complete defence against injection?', 'a', [
			['a', 'Injections can be reworded, hidden, or written in another language', 'A filter catches the examples you thought of.'],
			['b', 'Models never read documents', 'Indirect injection arrives in content the agent fetches.'],
			['c', 'Permissions are checked by the model', 'Permission is checked in code.'],
		]),
		fill('m11-p2', 'Name the three risky ingredients: untrusted input, private data, and an external ...', ['action'], 'The third ingredient is an external action such as sending or deleting.', 'The third ingredient is an external action.'),
		choice('m11-p3', 'Where must the allowed recipient list come from?', 'b', [
			['a', 'The model’s arguments', 'Model arguments can be steered by injected text.'],
			['b', 'Application state', 'The session and the task definition cannot be changed by the content the model reads.'],
			['c', 'The email body', 'The body is untrusted input.'],
		]),
	]),
	q('11-safety-observability/traces-and-privacy', 'Traces, denials and private data', [
		choice('m11-t1', 'Why can a low error rate hide a high denial rate?', 'c', [
			['a', 'Denials always crash the request', 'A denied action can return normally.'],
			['b', 'Traces never record tools', 'The decision has to be a separate field.'],
			['c', 'A denied action can return normally, so error counts never show it', 'Record the permission decision apart from the outcome.'],
		]),
		fill('m11-t2', 'What latency figure shows the slow tail that the average hides?', ['P99', 'p99'], 'P99 is the time below which 99% of requests finish.', 'P99.'),
		choice('m11-t3', 'What should a tool-call span avoid storing in clear?', 'a', [
			['a', 'Record contents and personal identifiers', 'Traces are stored and shared, so private data spreads.'],
			['b', 'The tool name', 'The tool name is useful and not the private record.'],
			['c', 'The latency', 'Latency belongs on the span.'],
		]),
	]),
	q('11-safety-observability/cost-and-governance', 'Cost per success and governance', [
		choice('m11-c1', 'Why can a cheaper model raise cost per successful task?', 'b', [
			['a', 'Cheap models never fail', 'If it fails more often, retries are part of the cost.'],
			['b', 'Failures and retries still cost money, and success is counted only when the quality bar is met', 'Divide total cost by successful tasks.'],
			['c', 'Cost per success ignores retries', 'Retries are included.'],
		]),
		fill('m11-c2', 'Cost per successful task equals total cost of all attempts divided by what?', ['tasks completed successfully', 'successful tasks', 'successes'], 'Divide by tasks completed successfully.', 'Divide by successful tasks.'),
		choice('m11-c3', 'Who owns the prompts, tools, data, and users of a deployed system?', 'a', [
			['a', 'The organisation that deploys it', 'The model vendor does not own those controls.'],
			['b', 'The model vendor alone', 'The deploying organisation names the owner.'],
			['c', 'Nobody, once the model is hosted', 'Governance names who decides and who maintains each control.'],
		]),
	]),
	q('11-safety-observability/self-check', 'Self-check: safety, observability and cost', [
		choice('m11-s1', 'A session id groups a failed attempt and its retry. What permission does it grant?', 'c', [
			['a', 'Full access to the user’s files', 'A session id is a label for investigation.'],
			['b', 'Permission to skip authorisation', 'Permission comes from authentication and authorisation at the point of action.'],
			['c', 'None', 'It grants no permission.'],
		]),
		fill('m11-s2', 'An assistant reads chat, looks up orders, and can issue refunds. The refund is which risky ingredient?', ['external action', 'action'], 'The refund is the external action.', 'It is an external action.'),
		choice('m11-s3', 'Why must recipient lists come from application state?', 'b', [
			['a', 'Models cannot read email addresses', 'The issue is that model arguments can be steered.'],
			['b', 'Injected text can steer model arguments', 'Application state comes from the session and the task.'],
			['c', 'Traces already enforce the list', 'Traces do not enforce permission.'],
		]),
	]),
	q('11-safety-observability/topic-map', 'Topic map: safety, observability and cost', [
		choice('m11-m1', 'Which public list is linked for prompt injection?', 'a', [
			['a', 'The OWASP Top 10 for LLM applications', 'Prompt injection is the first item on that list.'],
			['b', 'A private ticket', 'The map links public sources.'],
			['c', 'The glossary only', 'The outward level links the public OWASP page.'],
		]),
		fill('m11-m2', 'Which level covers OpenTelemetry conventions for model calls?', ['Out in the world', 'out in the world'], 'Current tracing conventions sit on the outward level.', 'Out in the world.'),
		choice('m11-m3', 'Why does the map keep permission checks separate from traces?', 'b', [
			['a', 'Traces prevent attacks', 'Traces help you investigate. They do not enforce permission.'],
			['b', 'Observability explains what happened and does not authorise actions', 'The lesson makes that distinction.'],
			['c', 'Permission checks replace logs', 'Both are needed, for different jobs.'],
		]),
	]),
	q('12-mlops', 'MLOps, model hosting and deployment', [
		choice('m12-i1', 'What does production ask of code that a notebook does not?', 'c', [
			['a', 'That it ran once on one machine', 'Production asks it to run anywhere and explain failures.'],
			['b', 'That secrets are committed', 'Secrets stay out of Git.'],
			['c', 'That it can be configured, observed, and run with trustworthy data', 'Serving also adds a memory budget.'],
		]),
		fill('m12-i2', 'Serving a model is a memory problem first. What must GPU memory hold besides the weights?', ['KV cache', 'key-value cache', 'cache'], 'The key-value cache grows with tokens and users.', 'The KV cache.'),
		choice('m12-i3', 'Which earlier module’s engineering habits does this module apply to models?', 'a', [
			['a', 'Software engineering', 'Configuration, tests, and evidence continue from module 3.'],
			['b', 'Only the start page', 'The habits come from the software engineering module.'],
			['c', 'Only portfolio writing', 'Hosting is the subject here.'],
		]),
	]),
	q('12-mlops/config-logging-containers', 'Configuration, logging and containers', [
		choice('m12-c1', 'A key was committed and deleted in the next commit. Is it safe?', 'b', [
			['a', 'Yes, because the latest commit is clean', 'History and clones still hold it.'],
			['b', 'No. Revoke and rotate it', 'Deleting the line does not remove it from history.'],
			['c', 'Yes, if the repository is private', 'A private clone still contains the secret.'],
		]),
		fill('m12-c2', 'A server inside a container must bind to which address so published traffic arrives?', ['0.0.0.0'], '127.0.0.1 means this container only.', 'Bind to 0.0.0.0.'),
		choice('m12-c3', 'Why copy the dependency file and install packages before copying the code?', 'a', [
			['a', 'A later code edit can reuse the install layer', 'The slow install stays cached when only code changes.'],
			['b', 'Docker cannot copy code first', 'It can. The cache is the reason for the order.'],
			['c', 'Logs require that order', 'The order is about layer caching.'],
		]),
	]),
	q('12-mlops/data-you-can-trust', 'Data you can trust', [
		choice('m12-d1', 'Why keep bronze data untouched?', 'c', [
			['a', 'Bronze is already curated for a model', 'Gold is the curated layer.'],
			['b', 'Raw data cannot be stored', 'Bronze is the raw arrival.'],
			['c', 'You can reprocess from the original arrival if cleaning is wrong', 'Bronze is also the audit trail.'],
		]),
		fill('m12-d2', 'Which layer is cleaned and consistent: bronze, silver, or gold?', ['silver'], 'Silver is cleaned and consistent.', 'Silver.'),
		choice('m12-d3', 'A conversion quietly turns many prices into missing values. What should the gate do?', 'b', [
			['a', 'Drop the missing rows and say nothing', 'A large failure can mean an upstream change. Count it, and stop above the threshold.'],
			['b', 'Count the new missing values, warn under a small threshold, and stop above it', 'The lesson’s stop-or-drop rule.'],
			['c', 'Train anyway', 'Silent data loss corrupts the result.'],
		]),
	]),
	q('12-mlops/hosting-a-model', 'Hosting a model', [
		choice('m12-h1', 'Why does the KV cache, rather than the weights, usually limit how many users fit?', 'a', [
			['a', 'Weights are paid once. The cache is paid per token per user', 'The cache grows with concurrency and length.'],
			['b', 'Weights are paid per user', 'Weights are shared.'],
			['c', 'The cache is free', 'The cache uses GPU memory.'],
		]),
		fill('m12-h2', 'Which phase reads the whole prompt and fills the cache: prefill or decode?', ['prefill'], 'Prefill fills the cache. Decode writes one token at a time.', 'Prefill.'),
		choice('m12-h3', 'What should you check before task quality when choosing a model to serve?', 'c', [
			['a', 'Only the public benchmark rank', 'Fit, engine support, and licence come first.'],
			['b', 'Only the colour of the dashboard', 'The three checks are fit, engine support, and licence.'],
			['c', 'Whether it fits, whether the engine can run it, and whether the licence allows the use', 'Quality comes after those checks.'],
		]),
	]),
	q('12-mlops/self-check', 'Self-check: MLOps and model hosting', [
		choice('m12-s1', 'A request from inside the container works, but the published port refuses outside traffic. What is the likely cause?', 'b', [
			['a', 'The image is too small', 'The usual cause is the bind address.'],
			['b', 'The app is bound to 127.0.0.1', 'Bind to 0.0.0.0.'],
			['c', 'Bronze data is missing', 'This symptom is about the container network.'],
		]),
		fill('m12-s2', 'About how many bytes per parameter does bf16 use?', ['2'], 'bf16 and fp16 use about 2 bytes per parameter.', '2 bytes.'),
		choice('m12-s3', 'A long wait followed by a normal token stream is usually:', 'a', [
			['a', 'Queueing or prefill', 'A stuttering stream is usually decode.'],
			['b', 'A Git conflict', 'The symptom is about serving latency.'],
			['c', 'A missing README', 'The wait is in the serving path.'],
		]),
	]),
	q('12-mlops/topic-map', 'Topic map: MLOps and model hosting', [
		choice('m12-m1', 'Where do current vLLM memory docs sit?', 'c', [
			['a', 'Only in the quiz', 'The outward level links the public docs.'],
			['b', 'They are not linked', 'The map links vLLM documentation.'],
			['c', 'Out in the world', 'That level covers current serving docs.'],
		]),
		fill('m12-m2', 'Which level links to the container lesson?', ['Fundamentals', 'fundamentals'], 'Containers are a fundamental of this module.', 'Fundamentals.'),
		choice('m12-m3', 'Why does the map mention Docker layer caching?', 'a', [
			['a', 'Install order decides whether a code edit reuses the slow layer', 'That is the production habit from the container lesson.'],
			['b', 'Caches replace tests', 'Caching speeds builds. Tests still run.'],
			['c', 'Layers store API keys safely', 'Secrets stay out of the image.'],
		]),
	]),
	q('13-scoping', 'Scoping, system design and portfolio', [
		choice('m13-i1', 'What is the scarce skill this module trains?', 'b', [
			['a', 'Typing speed', 'Judgement about what to build and whether it is any good.'],
			['b', 'Judgement: what to build, why, and whether the result is any good', 'Coding agents can write much of the code.'],
			['c', 'Memorising model names', 'Scoping starts from the outcome.'],
		]),
		fill('m13-i2', 'Scoping turns a vague request into an agreed outcome with what?', ['evidence'], 'A scope names an outcome and how you would notice it.', 'Evidence.'),
		choice('m13-i3', 'When should technology be chosen?', 'c', [
			['a', 'Before the problem is named', 'Technology comes last.'],
			['b', 'Before any baseline exists', 'If you cannot name the baseline, the project is not scoped.'],
			['c', 'After the outcome, boundaries, and evidence are clear', 'Design chooses the least complex system that meets the scope.'],
		]),
	]),
	q('13-scoping/scoping-and-discovery', 'Scoping and discovery', [
		choice('m13-s1', 'A client asks for a chatbot. What is the chatbot?', 'a', [
			['a', 'A proposed feature, not yet the outcome', 'The scope names the outcome and how you would notice it.'],
			['b', 'The finished scope', 'A feature request is the client’s guess about how to reach an outcome.'],
			['c', 'The baseline', 'The baseline is today’s measured performance.'],
		]),
		fill('m13-s2', 'How many parts does the lesson give a scope?', ['7', 'seven'], 'Problem, users, value, boundaries, evidence, constraints, and the next decision.', 'Seven.'),
		choice('m13-s3', 'Which discovery question is more useful?', 'b', [
			['a', 'Would a chatbot help?', 'Ask for examples, numbers, and exceptions.'],
			['b', 'Show me the last difficult case', 'A real case can change what you build.'],
			['c', 'Which model is fashionable?', 'Technology comes last.'],
		]),
	]),
	q('13-scoping/requirements-and-approach', 'Testable requirements and the approach ladder', [
		choice('m13-r1', 'Why rewrite “the assistant must be accurate”?', 'c', [
			['a', 'Accurate is already a test', 'Accurate has no test.'],
			['b', 'Requirements should stay vague', 'Someone else must be able to check the requirement.'],
			['c', 'A checkable version names the set, the pass mark, and uncovered questions', 'Words like accurate need a number, a test, and an owner.'],
		]),
		fill('m13-r2', 'On the approach ladder, what is rung 1?', ['plain software', 'rules', 'plain software: rules'], 'Rung 1 is plain software: rules, lookups, forms, and queries.', 'Plain software.'),
		choice('m13-r3', 'The documents are short and known in advance. What should you try before retrieval?', 'a', [
			['a', 'Put them in the prompt', 'Retrieval earns its place when the collection is large, changing, or access-filtered.'],
			['b', 'Start with a multi-agent system', 'Climb only as far as the requirement forces.'],
			['c', 'Skip the evaluation set', 'Examples become the evaluation set.'],
		]),
	]),
	q('13-scoping/system-design-blocks', 'System design building blocks', [
		choice('m13-b1', 'Which block keeps popular answers close so the slow path runs less often?', 'b', [
			['a', 'Sharding', 'Sharding splits data across machines.'],
			['b', 'Cache', 'A cache stores popular answers.'],
			['c', 'CDN only, for database rows', 'A CDN copies files near users. An application cache is the usual answer cache.'],
		]),
		fill('m13-b2', 'Which block finds passages by meaning?', ['vector database', 'vector db'], 'A vector database searches by meaning.', 'Vector database.'),
		choice('m13-b3', 'What should you ask before you draw the blocks?', 'a', [
			['a', 'What the system does, and the limits: users, latency, data location, and the cost of a wrong answer', 'Agree the job and the limits first.'],
			['b', 'Which logo to use', 'The design conversation starts with the job.'],
			['c', 'How to skip monitoring', 'Monitoring is one of the blocks.'],
		]),
	]),
	q('13-scoping/portfolio-projects', 'Portfolio project ideas', [
		choice('m13-p1', 'What should a portfolio project prove?', 'c', [
			['a', 'A slide with no runnable code', 'It should prove a skill with evidence.'],
			['b', 'A private assigned scenario', 'Use public or synthetic data and your own example.'],
			['c', 'A skill, with a held-out result and one failure', 'A stranger should be able to run it.'],
		]),
		fill('m13-p2', 'The document helpdesk should refuse when the answer is not in the what?', ['documents', 'docs'], 'Refuse when the answer is not in the documents.', 'The documents.'),
		choice('m13-p3', 'What must stay out of the repository?', 'a', [
			['a', 'Secrets, personal data, and someone else’s assigned scenario', 'A public dataset and a README are enough.'],
			['b', 'The held-out result', 'The result belongs in the write-up.'],
			['c', 'The baseline', 'The baseline is part of the presentation.'],
		]),
	]),
	q('13-scoping/self-check', 'Self-check: scoping and system design', [
		choice('m13-k1', 'Most questions are about the same fifteen warehouse metrics. What should the first design be?', 'b', [
			['a', 'An agent that writes any SQL', 'Start lower: fixed queries or a dashboard.'],
			['b', 'Fixed queries or a dashboard using the agreed definitions', 'Climb only for questions those queries cannot express.'],
			['c', 'A demo on three hand-picked rows', 'Hand-picked examples are not feasibility evidence.'],
		]),
		fill('m13-k2', 'A demo on three hand-picked examples is not evidence of what?', ['feasibility'], 'Feasibility needs representative and ugly samples.', 'Feasibility.'),
		choice('m13-k3', 'What is missing if a sponsor asks for “an AI agent to automate quotes”?', 'a', [
			['a', 'The problem, users, outcome, boundaries, evidence, constraints, and next decision', 'Automate quotes is a feature, not a scope.'],
			['b', 'Only the model name', 'The scope is missing the outcome and the evidence.'],
			['c', 'Nothing', 'The request is not yet a scope.'],
		]),
	]),
	q('13-scoping/topic-map', 'Topic map: scoping and system design', [
		choice('m13-m1', 'Where does the C4 model sit on this map?', 'c', [
			['a', 'It replaces the approach ladder', 'C4 is a way to draw a system at different zoom levels.'],
			['b', 'It is not linked', 'The outward level links a public C4 explanation.'],
			['c', 'Out in the world', 'It is a current public reference for architecture diagrams.'],
		]),
		fill('m13-m2', 'Which level links to the building-blocks lesson?', ['Fundamentals', 'fundamentals'], 'The building blocks are taught in this module.', 'Fundamentals.'),
		choice('m13-m3', 'Why does the map keep the approach ladder near the start?', 'b', [
			['a', 'Every project should start with an agent', 'The ladder starts with plain software.'],
			['b', 'The simplest approach that meets the requirement comes first', 'Climb only when a lower rung cannot do the job.'],
			['c', 'Scoping is only about diagrams', 'Scoping starts from the outcome.'],
		]),
	]),
	q('01-environment/topic-map', 'Topic map: developer environment', [
		choice('m1-map1', 'Which level links to the WSL lesson?', 'a', [
			['a', 'Fundamentals', 'Installing Ubuntu is a fundamental of module 1.'],
			['b', 'Out in the world only', 'The lesson link is on the fundamentals level.'],
			['c', 'Nowhere', 'The map links the lesson.'],
		]),
		fill('m1-map2', 'Which level covers current public docs for WSL and SSH?', ['Out in the world', 'out in the world'], 'Current docs sit on the outward level.', 'Out in the world.'),
		choice('m1-map3', 'Why does the map separate Windows, Ubuntu, and a remote workspace?', 'b', [
			['a', 'They are the same folder', 'They are different places. A path belongs to one of them.'],
			['b', 'A file lives in one of those places, and the path depends on which', 'That distinction is the point of the module.'],
			['c', 'Remote workspaces cannot store files', 'A workspace has its own disk.'],
		]),
	]),
	q('02-python-git/topic-map', 'Topic map: Python, environments and Git', [
		choice('m2-map1', 'Where does the uv lesson sit?', 'c', [
			['a', 'Out in the world only', 'The lesson is a fundamental.'],
			['b', 'It is not linked', 'The map links the uv lesson.'],
			['c', 'Fundamentals', 'Environments are part of the module.'],
		]),
		fill('m2-map2', 'Which level links current uv and Git documentation?', ['Out in the world', 'out in the world'], 'Current docs sit on the outward level.', 'Out in the world.'),
		choice('m2-map3', 'Why does the map include kernels?', 'a', [
			['a', 'A notebook can use a different Python from the project environment', 'The kernel lesson covers that failure.'],
			['b', 'Kernels replace Git', 'Git is a separate fundamental.'],
			['c', 'Kernels store API keys', 'Keys belong in the environment, not in a notebook kernel.'],
		]),
	]),
	q('03-software-engineering/topic-map', 'Topic map: software engineering', [
		choice('m3-map1', 'Where does the testing lesson sit?', 'b', [
			['a', 'Out in the world only', 'Testing is a fundamental of the module.'],
			['b', 'Fundamentals', 'The map links the lesson.'],
			['c', 'Nowhere', 'The lesson is linked.'],
		]),
		fill('m3-map2', 'Which level covers current guidance on coding agents and project instruction files?', ['Out in the world', 'out in the world'], 'Current agent practice sits on the outward level.', 'Out in the world.'),
		choice('m3-map3', 'Why does the map include design for change?', 'c', [
			['a', 'Design is only about class count', 'The lesson judges a design by the cost of the next change.'],
			['b', 'Tests replace design', 'Both are on the map.'],
			['c', 'The next change should stay local', 'That is the module’s measuring stick.'],
		]),
	]),
	q('04-data-ml/topic-map', 'Topic map: data and classical ML', [
		choice('m4-map1', 'Where does leakage sit?', 'a', [
			['a', 'Fundamentals, linked to the cleaning lesson', 'Fitting on the whole table before the split is a core mistake.'],
			['b', 'Only as a research paper', 'The lesson teaches it directly.'],
			['c', 'Nowhere', 'The map links the lesson.'],
		]),
		fill('m4-map2', 'Which level links current scikit-learn documentation?', ['Out in the world', 'out in the world'], 'Current library docs sit on the outward level.', 'Out in the world.'),
		choice('m4-map3', 'Why does the map mention a naive baseline?', 'b', [
			['a', 'A baseline is optional decoration', 'A model that cannot beat the baseline is not ready.'],
			['b', 'A score means little until it beats a simple baseline', 'The module starts simple.'],
			['c', 'Baselines replace the test set', 'The baseline is scored on the same fair split.'],
		]),
	]),
	q('05-neural-nets/topic-map', 'Topic map: neural networks', [
		choice('m5-map1', 'Where does the training-loop lesson sit?', 'c', [
			['a', 'Out in the world only', 'The loop is a fundamental.'],
			['b', 'It is not linked', 'The map links the lesson.'],
			['c', 'Fundamentals', 'How a network learns is the first lesson.'],
		]),
		fill('m5-map2', 'Which level links current PyTorch tutorials?', ['Out in the world', 'out in the world'], 'Current tutorials sit on the outward level.', 'Out in the world.'),
		choice('m5-map3', 'Why does the map include time-series leakage?', 'a', [
			['a', 'A random split can let a forecast see the future', 'The lesson requires a split by time.'],
			['b', 'Time series cannot be modelled', 'The module teaches forecasting without leakage.'],
			['c', 'Leakage only affects images', 'Images can usually be shuffled. Time series cannot.'],
		]),
	]),
];
