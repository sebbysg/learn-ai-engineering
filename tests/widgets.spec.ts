import { expect, test, type Page } from '@playwright/test';

async function changed(page: Page, root: string, act: () => Promise<void>) {
	const widget = page.locator(root).first();
	await expect(widget).toBeVisible();
	const before = await widget.innerText();
	await act();
	await expect.poll(async () => widget.innerText()).not.toBe(before);
}

test('threshold explorer responds to the slider', async ({ page }) => {
	await page.goto('/04-data-ml/metrics-tuning-pipelines/');
	await changed(page, '[data-explorable="threshold"]', async () => {
		await page.locator('[data-threshold]').fill('0.8');
		await page.locator('[data-threshold]').dispatchEvent('input');
	});
});

test('gradient explorer takes a step', async ({ page }) => {
	await page.goto('/05-neural-nets/training-loop/');
	await changed(page, '[data-explorable="gradient"]', async () => {
		await page.locator('[data-gd-step]').click();
	});
});

test('overfit explorer responds to degree', async ({ page }) => {
	await page.goto('/05-neural-nets/training-loop/');
	const slider = page.locator('[data-explorable="overfit"] input[type="range"]').first();
	await changed(page, '[data-explorable="overfit"]', async () => {
		await slider.fill('7');
		await slider.dispatchEvent('input');
	});
});

test('tokeniser updates for new text', async ({ page }) => {
	await page.goto('/06-nlp-transformers/tokens-and-embeddings/');
	await changed(page, '[data-explorable="tokeniser"], [data-explorable="tokenizer"]', async () => {
		const field = page.locator('[data-token-input]');
		await field.fill('token counts change');
		await field.dispatchEvent('input');
	});
});

test('embedding explorer changes the pair', async ({ page }) => {
	await page.goto('/06-nlp-transformers/tokens-and-embeddings/');
	await changed(page, '[data-explorable="embedding"]', async () => {
		await page.locator('[data-vec-b]').selectOption('loan');
	});
});

test('attention stepper advances', async ({ page }) => {
	await page.goto('/06-nlp-transformers/attention-and-transformers/');
	await changed(page, '[data-stepper="attention"]', async () => {
		await page.locator('[data-stepper="attention"] [data-step-next]').click();
	});
});

test('cost calculator responds to tokens', async ({ page }) => {
	await page.goto('/07-calling-llms/calls-cost-and-keys/');
	await changed(page, '[data-explorable="cost"]', async () => {
		await page.locator('[data-cost-out]').fill('800');
		await page.locator('[data-cost-out]').dispatchEvent('input');
	});
});

test('sampler responds to temperature', async ({ page }) => {
	await page.goto('/07-calling-llms/prompting/');
	const slider = page.locator('[data-explorable="sampler"] input[type="range"]').first();
	await changed(page, '[data-explorable="sampler"]', async () => {
		await slider.fill('1.5');
		await slider.dispatchEvent('input');
	});
});

test('schema check responds to input', async ({ page }) => {
	await page.goto('/07-calling-llms/reliable-output/');
	await changed(page, '[data-explorable="schema"]', async () => {
		await page.locator('[data-explorable="schema"] button').first().click();
	});
});

test('chunk splitter responds to size', async ({ page }) => {
	await page.goto('/08-rag/ingestion-and-chunking/');
	await changed(page, '[data-explorable="chunk"]', async () => {
		await page.locator('[data-chunk-size]').fill('120');
		await page.locator('[data-chunk-size]').dispatchEvent('input');
	});
});

test('metrics calculator starts on the lesson example', async ({ page }) => {
	await page.goto('/08-rag/retrieval-and-metrics/');
	await expect(page.locator('[data-metric-readout]')).toContainText('MRR 0.50');
	await changed(page, '[data-explorable="metrics"]', async () => {
		await page.locator('[data-metric-k]').fill('5');
		await page.locator('[data-metric-k]').dispatchEvent('input');
	});
});

test('rerank view responds', async ({ page }) => {
	await page.goto('/08-rag/improving-rag/');
	await changed(page, '[data-explorable="rerank"]', async () => {
		const control = page.locator('[data-explorable="rerank"] button, [data-explorable="rerank"] input').first();
		await control.click();
	});
});

test('eval explorer responds to counts', async ({ page }) => {
	await page.goto('/09-evaluation/golden-sets-and-checks/');
	await changed(page, '[data-explorable="eval"]', async () => {
		await page.locator('[data-eval-fail]').fill('20');
		await page.locator('[data-eval-fail]').dispatchEvent('input');
	});
});

test('agent loop takes a step', async ({ page }) => {
	await page.goto('/10-agents/tools-loop-and-stopping/');
	await changed(page, '[data-explorable="agent-loop"], [data-explorable="loop"]', async () => {
		await page.locator('[data-loop-step]').click();
	});
});

test('injection spotter records a choice', async ({ page }) => {
	await page.goto('/11-safety-observability/injection-and-permissions/');
	await changed(page, '[data-explorable="injection"]', async () => {
		await page.locator('[data-explorable="injection"] input[value="b"]').check();
		await page.locator('[data-explorable="injection"] button[type="submit"]').click();
	});
});

test('permission check responds', async ({ page }) => {
	await page.goto('/11-safety-observability/injection-and-permissions/');
	await changed(page, '[data-explorable="permission"]', async () => {
		await page.locator('[data-perm-check]').click();
	});
});

test('cost per task responds', async ({ page }) => {
	await page.goto('/11-safety-observability/cost-and-governance/');
	await expect(page.locator('[data-explorable="cost-task"]')).toBeVisible();
	await changed(page, '[data-explorable="cost-task"]', async () => {
		await page.locator('[data-cpt-ok]').fill('3');
		await page.locator('[data-cpt-ok]').dispatchEvent('input');
	});
});

test('trace explorer responds', async ({ page }) => {
	await page.goto('/11-safety-observability/traces-and-privacy/');
	await changed(page, '[data-explorable="trace"]', async () => {
		await page.locator('[data-explorable="trace"] summary').nth(1).click();
	});
});

test('VRAM budget responds to model size', async ({ page }) => {
	await page.goto('/12-mlops/hosting-a-model/');
	await changed(page, '[data-explorable="vram"]', async () => {
		await page.locator('[data-vram-params]').fill('13');
		await page.locator('[data-vram-params]').dispatchEvent('input');
	});
});

test('prefill stepper advances', async ({ page }) => {
	await page.goto('/12-mlops/hosting-a-model/');
	await changed(page, '[data-stepper="prefill"]', async () => {
		await page.locator('[data-stepper="prefill"] [data-step-next]').click();
	});
});

test('docker layers respond', async ({ page }) => {
	await page.goto('/12-mlops/config-logging-containers/');
	await changed(page, '[data-explorable="docker"]', async () => {
		await page.locator('[data-docker-edit]').check();
	});
});

test('ladder chooser responds', async ({ page }) => {
	await page.goto('/13-scoping/requirements-and-approach/');
	await changed(page, '[data-explorable="ladder"]', async () => {
		await page.locator('[data-ladder-req]').selectOption({ index: 1 });
	});
});

test('block picker responds', async ({ page }) => {
	await page.goto('/13-scoping/system-design-blocks/');
	await changed(page, '[data-explorable="blocks"]', async () => {
		await page.locator('[data-block-problem]').selectOption({ index: 1 });
	});
});

test('acceptance exercise responds', async ({ page }) => {
	await page.goto('/13-scoping/requirements-and-approach/');
	await changed(page, '[data-explorable="acceptance"]', async () => {
		await page.locator('[data-acc-input]').fill('The report includes the date and the total.');
		await page.locator('[data-acc-check]').click();
	});
});

test('git stepper advances', async ({ page }) => {
	await page.goto('/02-python-git/git-workflow/');
	await changed(page, '[data-stepper="git-branch"]', async () => {
		await page.locator('[data-stepper="git-branch"] [data-step-next]').click();
	});
});

test('terminal drill checks an answer', async ({ page }) => {
	await page.goto('/01-environment/terminal-and-paths/');
	await changed(page, '[data-drill]', async () => {
		const input = page.locator('[data-drill] input[type="text"], [data-drill] input[type="radio"]').first();
		if (await input.getAttribute('type') === 'radio') await input.check();
		else await input.fill('pwd');
		await page.locator('[data-drill] button').first().click();
	});
});

test('scenario records a choice', async ({ page }) => {
	await page.goto('/03-software-engineering/design-for-change/');
	await changed(page, '[data-scenario]', async () => {
		await page.locator('[data-scenario] input[type="radio"]').first().check();
		await page.locator('[data-scenario] button').first().click();
	});
});

test('code cell renders without starting Python', async ({ page }) => {
	await page.goto('/02-python-git/python-essentials/');
	await expect(page.locator('[data-code-cell]').first()).toBeVisible();
	await expect(page.locator('[data-code-cell] textarea[spellcheck="false"]').first()).toBeVisible();
});

test('capacity estimator responds to users', async ({ page }) => {
	await page.goto('/system-design/');
	await changed(page, '[data-explorable="capacity"]', async () => {
		await page.locator('[data-cap-users]').fill('2000000');
		await page.locator('[data-cap-users]').dispatchEvent('input');
	});
});

test('design stepper advances', async ({ page }) => {
	await page.goto('/system-design/');
	await changed(page, '[data-stepper="design-steps"]', async () => {
		await page.locator('[data-stepper="design-steps"] [data-step-next]').click();
	});
});

test('url shortener diagram and 10x load widget respond', async ({ page }) => {
	await page.goto('/system-design/url-shortener/');
	await expect(page.locator('[data-diagram-frame] iframe')).toHaveAttribute('src', /\/diagrams\/url-shortener\.html/);
	await changed(page, '[data-explorable="load-url"]', async () => {
		await page.locator('[data-load-slider]').fill('10');
		await page.locator('[data-load-slider]').dispatchEvent('input');
	});
	await expect(page.locator('[data-load-result]')).toContainText('the database is the first part over capacity');
});

test('data and ML case studies show the estimator, diagram, and 10x widget', async ({ page }) => {
	const pages = [
		{ route: '/system-design/recommendation-engine/', diagram: /\/diagrams\/recommendation-engine\.html/, load: 'load-rec', broken: 'the ranker is the first part over capacity' },
		{ route: '/system-design/fraud-detection/', diagram: /\/diagrams\/fraud-detection\.html/, load: 'load-fraud', broken: 'the live feature lookup is the first part over capacity' },
		{ route: '/system-design/data-pipelines-feature-store/', diagram: /\/diagrams\/feature-store-pipeline\.html/, load: 'load-features', broken: 'the online feature store is the first part over capacity' },
		{ route: '/system-design/ml-platform/', diagram: /\/diagrams\/ml-platform\.html/, load: 'load-mlplat', broken: 'the model server is the first part over capacity' },
	];
	for (const item of pages) {
		await page.goto(item.route);
		await expect(page.locator('[data-diagram-frame] iframe')).toHaveAttribute('src', item.diagram);
		await expect(page.locator('[data-explorable="capacity"]')).toBeVisible();
		await expect(page.locator('[data-time-estimate]')).toContainText('Read');
		await expect(page.locator('[data-read-aloud]')).toBeVisible();
		await expect(page.locator('.time-badge').first()).toBeVisible();
		await expect(page.locator('[data-quiz]')).toBeVisible();
		await changed(page, `[data-explorable="${item.load}"]`, async () => {
			await page.locator(`[data-explorable="${item.load}"] [data-load-slider]`).fill('10');
			await page.locator(`[data-explorable="${item.load}"] [data-load-slider]`).dispatchEvent('input');
		});
		await expect(page.locator(`[data-explorable="${item.load}"] [data-load-result]`)).toContainText(item.broken);
	}
});

test('system design index groups classic and data and ML case studies', async ({ page }) => {
	await page.goto('/system-design/');
	const main = page.locator('main');
	await expect(main.getByRole('heading', { name: 'Classic systems' })).toBeVisible();
	await expect(main.getByRole('heading', { name: 'Data and ML systems' })).toBeVisible();
	await expect(main.getByRole('link', { name: 'Recommendation engine' }).first()).toBeVisible();
	await expect(main.getByRole('link', { name: 'ML platform' }).first()).toBeVisible();
	await expect(page.locator('[data-lesson-times]')).toContainText('Recommendation engine');
	await expect(page.locator('[data-lesson-times]')).toContainText('ML platform');
});

test('LLM and AI case studies show the estimator, diagram, and 10x widget', async ({ page }) => {
	const pages = [
		{ route: '/system-design/enterprise-rag/', diagram: /\/diagrams\/enterprise-rag\.html/, load: 'load-rag', broken: 'the answer model is the first part over capacity' },
		{ route: '/system-design/support-agent/', diagram: /\/diagrams\/support-agent\.html/, load: 'load-support', broken: 'the agent model is the first part over capacity' },
		{ route: '/system-design/llm-gateway/', diagram: /\/diagrams\/llm-gateway\.html/, load: 'load-gateway', broken: 'the provider quota is the first part over capacity' },
		{ route: '/system-design/document-processing/', diagram: /\/diagrams\/document-processing\.html/, load: 'load-docs', broken: 'the field extractor is the first part over capacity' },
		{ route: '/system-design/voice-assistant/', diagram: /\/diagrams\/voice-assistant\.html/, load: 'load-voice', broken: 'the answer model is the first part over capacity' },
		{ route: '/system-design/agent-platform/', diagram: /\/diagrams\/agent-platform\.html/, load: 'load-agent', broken: 'the sandbox pool is the first part over capacity' },
		{ route: '/system-design/multi-tenant-saas/', diagram: /\/diagrams\/multi-tenant-saas\.html/, load: 'load-tenant', broken: 'the shared model pool is the first part over capacity' },
	];
	for (const item of pages) {
		await page.goto(item.route);
		await expect(page.locator('[data-diagram-frame] iframe')).toHaveAttribute('src', item.diagram);
		await expect(page.locator('[data-explorable="capacity"]')).toBeVisible();
		await expect(page.locator('[data-time-estimate]')).toContainText('Read');
		await expect(page.locator('[data-read-aloud]')).toBeVisible();
		await expect(page.locator('.time-badge').first()).toBeVisible();
		await expect(page.locator('[data-quiz]')).toBeVisible();
		await changed(page, `[data-explorable="${item.load}"]`, async () => {
			await page.locator(`[data-explorable="${item.load}"] [data-load-slider]`).fill('10');
			await page.locator(`[data-explorable="${item.load}"] [data-load-slider]`).dispatchEvent('input');
		});
		await expect(page.locator(`[data-explorable="${item.load}"] [data-load-result]`)).toContainText(item.broken);
	}
});

test('system design index groups LLM and AI case studies', async ({ page }) => {
	await page.goto('/system-design/');
	const main = page.locator('main');
	await expect(main.getByRole('heading', { name: 'LLM and AI systems' })).toBeVisible();
	await expect(main.getByRole('link', { name: 'Enterprise RAG knowledge assistant' }).first()).toBeVisible();
	await expect(main.getByRole('link', { name: 'Multi-tenant AI SaaS' }).first()).toBeVisible();
	await expect(page.locator('[data-lesson-times]')).toContainText('Enterprise RAG knowledge assistant');
	await expect(page.locator('[data-lesson-times]')).toContainText('Multi-tenant AI SaaS');
});

test('each case study page has a diagram, walkthrough, and load widget', async ({ page }) => {
	const pages = [
		'/system-design/chat/',
		'/system-design/news-feed/',
		'/system-design/checkout/',
		'/system-design/ride-hailing/',
		'/system-design/video-streaming/',
		'/system-design/search-autocomplete/',
		'/system-design/notifications/',
		'/system-design/recommendation-engine/',
		'/system-design/fraud-detection/',
		'/system-design/data-pipelines-feature-store/',
		'/system-design/ml-platform/',
		'/system-design/enterprise-rag/',
		'/system-design/support-agent/',
		'/system-design/llm-gateway/',
		'/system-design/document-processing/',
		'/system-design/voice-assistant/',
		'/system-design/agent-platform/',
		'/system-design/multi-tenant-saas/',
	];
	for (const route of pages) {
		await page.goto(route);
		await expect(page.locator('[data-diagram-frame] iframe')).toBeVisible();
		await expect(page.locator('[data-stepper]')).toBeVisible();
		await expect(page.locator('[data-load-slider]')).toBeVisible();
	}
});

test('capstone rubric saves a tick', async ({ page }) => {
	await page.goto('/capstones/foundations/');
	const box = page.locator('[data-rubric="capstone-foundations"] input').first();
	await box.check();
	await page.reload();
	await expect(page.locator('[data-rubric="capstone-foundations"] input').first()).toBeChecked();
});

test('module 1 path tree explorer moves across folders and toggles hidden files', async ({ page }) => {
	await page.goto('/01-environment/terminal-and-paths/');
	const tree = page.locator('[data-m01-tree]');
	await expect(tree.locator('[data-tree-pwd]')).toHaveText('/home/you');
	await tree.locator('[data-tree-cmd="demo"]').click();
	await expect(tree.locator('[data-tree-pwd]')).toHaveText('/home/you/projects/demo');
	await tree.locator('[data-tree-cmd="up"]').click();
	await expect(tree.locator('[data-tree-pwd]')).toHaveText('/home/you/projects');
	await tree.locator('[data-tree-cmd="home"]').click();
	await tree.locator('[data-tree-hidden]').click();
	await expect(tree.locator('[data-tree-ls]')).toContainText('.bashrc');
});

test('module 1 VS Code remote mockup switches connection target', async ({ page }) => {
	await page.goto('/01-environment/vscode-remote/');
	const mockup = page.locator('[data-vsc-mockup]');
	await expect(mockup.locator('[data-vsc-pill]')).toContainText('WSL: Ubuntu');
	await mockup.locator('[data-vsc-target="ssh"]').click();
	await expect(mockup.locator('[data-vsc-pill]')).toContainText('SSH: coder.my-workspace');
	await expect(mockup.locator('[data-vsc-term]')).toContainText('ubuntu@workspace');
});

test('module 2 traceback decoder switches between error cases', async ({ page }) => {
	await page.goto('/02-python-git/python-essentials/');
	const tb = page.locator('[data-m02-tb]');
	await expect(tb.locator('[data-tb-lines]')).toContainText("KeyError: 'amount'");
	await tb.locator('[data-tb-case="file"]').click();
	await expect(tb.locator('[data-tb-lines]')).toContainText('FileNotFoundError');
	await tb.locator('[data-tb-case="mod"]').click();
	await expect(tb.locator('[data-tb-lines]')).toContainText('ModuleNotFoundError');
});

test('module 2 name binding visualizer switches modes and simulates mutable defaults', async ({ page }) => {
	await page.goto('/02-python-git/python-behaviours/');
	const mem = page.locator('[data-m02-mem]');
	await mem.locator('[data-alias-append]').click();
	await expect(mem.locator('[data-mem-out]')).toContainText('[1, 2, 3, 4]');
	await mem.locator('[data-mem-mode="default"]').click();
	await mem.locator('[data-def-call="2"]').click();
	await expect(mem.locator('[data-mem-out]')).toContainText("['a', 'b'] ['a', 'b']");
	await mem.locator('[data-def-var="safe"]').click();
	await expect(mem.locator('[data-mem-out]')).toContainText('r1 is r2 → False');
});

test('module 2 kernel routing explorer switches from system python to project venv', async ({ page }) => {
	await page.goto('/02-python-git/jupyter-kernels/');
	const kern = page.locator('[data-m02-kern]');
	await expect(kern.locator('[data-kern-out]')).toContainText('ModuleNotFoundError');
	await kern.locator('[data-kern-choice="venv"]').click();
	await expect(kern.locator('[data-kern-out]')).toContainText('.venv/bin/python');
	await expect(kern.locator('[data-kern-out]')).toContainText('pandas: 2.2.3');
});

test('module 2 git four places simulator shows staging trap and push outcome', async ({ page }) => {
	await page.goto('/02-python-git/git-history/');
	const g4 = page.locator('[data-m02-git4]');
	await g4.locator('[data-g4-step="3"]').click();
	await expect(g4.locator('[data-g4-zones]')).toContainText('a.py · v2');
	await expect(g4.locator('[data-g4-zones]')).toContainText('Still holds v1 snapshot!');
	await g4.locator('[data-g4-step="5"]').click();
	await expect(g4.locator('[data-g4-inspect]')).toContainText('The remote has v1');
});

test('module 3 edit count explorer toggles blast radius from 3 files to 1', async ({ page }) => {
	await page.goto('/03-software-engineering/design-for-change/');
	const ec = page.locator('[data-m03-edit]');
	await ec.locator('[data-ec-apply]').click();
	await expect(ec.locator('[data-ec-summary]')).toContainText('Edit count: 3');
	await ec.locator('[data-ec-mode="single"]').click();
	await expect(ec.locator('[data-ec-summary]')).toContainText('Edit count: 1');
});

test('module 3 debugging loop steps through evidence and anti-patterns', async ({ page }) => {
	await page.goto('/03-software-engineering/debugging/');
	const dbg = page.locator('[data-m03-dbg]');
	await dbg.locator('[data-dbg-step="5"]').click();
	await expect(dbg.locator('[data-dbg-panel]')).toContainText('Step 6 of 7');
	await expect(dbg.locator('[data-dbg-panel]')).toContainText('except: pass');
});

test('module 3 testing proof widget catches injected bug with risk tests', async ({ page }) => {
	await page.goto('/03-software-engineering/testing/');
	const t = page.locator('[data-m03-test]');
	await t.locator('[data-bug-state="bug"]').click();
	await expect(t.locator('[data-test-grid]')).toContainText('FALSE GREEN');
	await expect(t.locator('[data-test-grid]')).toContainText('CAUGHT BUG');
});

test('module 3 agent request inspector switches weak vs bounded prompt and highlights parts', async ({ page }) => {
	await page.goto('/03-software-engineering/coding-agents/');
	const ag = page.locator('[data-m03-agent]');
	await ag.locator('[data-ag-part="boundary"]').click();
	await expect(ag.locator('[data-ag-why]')).toContainText('Boundary');
	await ag.locator('[data-ag-mode="weak"]').click();
	await expect(ag.locator('[data-ag-box]')).toContainText('more robust');
});

test('module 4 encoding explorer switches between one-hot, ordinal, and target encoding', async ({ page }) => {
	await page.goto('/04-data-ml/cleaning-and-features/');
	const enc = page.locator('[data-m04-enc]');
	await expect(enc.locator('[data-enc-panel]')).toContainText('is_tea');
	await enc.locator('[data-enc-kind="ordinal"]').click();
	await expect(enc.locator('[data-enc-panel]')).toContainText('size_ord');
	await enc.locator('[data-enc-kind="target"]').click();
	await expect(enc.locator('[data-enc-panel]')).toContainText('train_mean_y');
});



