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

