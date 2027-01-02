import { allQuizzes } from '../../data/quizzes';
import { dueCards, REVIEW_KEY, loadStore, saveStore } from './review-store';
import {
	loadProgress,
	PROGRESS_KEY,
	recordQuiz,
	saveProgress,
	setManualDone,
	touchLesson,
	type ProgressStore,
} from './progress-store';
import type { ReviewStore } from './types';

const MODULES: { id: string; label: string }[] = [
	{ id: '01-environment', label: '1 · Environment' },
	{ id: '02-python-git', label: '2 · Python and Git' },
	{ id: '03-software-engineering', label: '3 · Software engineering' },
	{ id: '04-data-ml', label: '4 · Data and ML' },
	{ id: '05-neural-nets', label: '5 · Neural nets' },
	{ id: '06-nlp-transformers', label: '6 · NLP' },
	{ id: '07-calling-llms', label: '7 · Calling LLMs' },
	{ id: '08-rag', label: '8 · RAG' },
	{ id: '09-evaluation', label: '9 · Evaluation' },
	{ id: '10-agents', label: '10 · Agents' },
	{ id: '11-safety-observability', label: '11 · Safety' },
	{ id: '12-mlops', label: '12 · MLOps' },
	{ id: '13-scoping', label: '13 · Scoping' },
	{ id: 'system-design', label: 'System design' },
];

function trackable() {
	return allQuizzes().filter(
		(quiz) => (/^\d{2}-/.test(quiz.pageId) && !quiz.pageId.endsWith('/topic-map')) || quiz.pageId === 'system-design' || quiz.pageId.startsWith('system-design/'),
	);
}

function doneCount(store: ProgressStore, moduleId: string): { done: number; total: number } {
	const pages = trackable().filter((quiz) => quiz.pageId === moduleId || quiz.pageId.startsWith(`${moduleId}/`));
	const done = pages.filter((quiz) => store.lessons[quiz.pageId]?.done).length;
	return { done, total: pages.length };
}

export function mountLessonProgress(): void {
	const root = document.querySelector<HTMLElement>('[data-lesson-progress]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const pageId = root.dataset.pageId ?? '';
	const title = root.dataset.title ?? '';
	const href = root.dataset.href ?? window.location.pathname;
	if (!/^\d{2}-/.test(pageId) && pageId !== 'system-design' && !pageId.startsWith('system-design/')) {
		root.hidden = true;
		return;
	}
	touchLesson(pageId, title, href);
	const box = root.querySelector<HTMLInputElement>('input');
	const store = loadProgress();
	if (box) {
		box.checked = Boolean(store.lessons[pageId]?.done);
		box.addEventListener('change', () => {
			setManualDone(pageId, box.checked, title, href);
			paintSidebar();
		});
	}
}

export function mountModuleProgress(): void {
	const root = document.querySelector<HTMLElement>('[data-module-progress]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const moduleId = root.dataset.module ?? '';
	const store = loadProgress();
	const { done, total } = doneCount(store, moduleId);
	const label = root.querySelector('[data-module-label]');
	const bar = root.querySelector<HTMLElement>('[data-module-bar]');
	if (label) label.textContent = `${done} of ${total} lessons marked done`;
	if (bar) bar.style.width = total ? `${Math.round((done / total) * 100)}%` : '0%';
}

export function mountDashboard(): void {
	const root = document.querySelector<HTMLElement>('[data-progress-dashboard]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	paintDashboard(root);

	root.querySelector('[data-export]')?.addEventListener('click', () => {
		const payload = {
			progress: loadProgress(),
			review: loadStore(),
		};
		const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const link = document.createElement('a');
		link.href = url;
		link.download = 'learn-ai-engineering-progress.json';
		link.click();
		URL.revokeObjectURL(url);
	});

	const file = root.querySelector<HTMLInputElement>('[data-import-file]');
	root.querySelector('[data-import]')?.addEventListener('click', () => file?.click());
	file?.addEventListener('change', async () => {
		const chosen = file.files?.[0];
		if (!chosen) return;
		const status = root.querySelector('[data-progress-status]');
		const say = (message: string) => {
			if (status) status.textContent = message;
		};
		try {
			const parsed = JSON.parse(await chosen.text()) as {
				version?: number;
				cards?: ReviewStore['cards'];
				progress?: ProgressStore;
				review?: ReviewStore;
			} | null;
			// The review page exports its store on its own, without the wrapper.
			const review = parsed?.cards ? (parsed as ReviewStore) : parsed?.review;
			const progress = parsed?.progress;
			const hasProgress = progress?.version === 1 && typeof progress.lessons === 'object';
			const hasReview = review?.version === 1 && typeof review.cards === 'object';
			if (hasProgress) saveProgress(progress);
			if (hasReview) saveStore(review);
			if (hasProgress || hasReview) {
				paintDashboard(root);
				paintSidebar();
				say(`Imported ${[hasProgress && 'lesson progress', hasReview && 'review questions'].filter(Boolean).join(' and ')}.`);
			} else {
				say('That file has no progress or review data in it.');
			}
		} catch {
			say('That file could not be read as progress data.');
		}
		file.value = '';
	});

	root.querySelector('[data-reset]')?.addEventListener('click', () => {
		if (!window.confirm('Clear lesson progress and missed-question review from this browser?')) return;
		localStorage.removeItem(PROGRESS_KEY);
		localStorage.removeItem(REVIEW_KEY);
		paintDashboard(root);
		paintSidebar();
	});
}

function paintDashboard(root: HTMLElement): void {
	const store = loadProgress();
	const pages = trackable();
	const done = pages.filter((quiz) => store.lessons[quiz.pageId]?.done).length;
	const scored = pages.filter((quiz) => typeof store.lessons[quiz.pageId]?.score === 'number');
	const due = dueCards().length;
	const summary = root.querySelector('[data-progress-summary]');
	if (summary) {
		summary.textContent = `${done} of ${pages.length} lessons done. ${scored.length} quizzes scored. ${due} review item${due === 1 ? '' : 's'} due.`;
	}
	const cont = root.querySelector<HTMLElement>('[data-continue]');
	if (cont) {
		cont.replaceChildren();
		if (store.last) {
			const link = document.createElement('a');
			link.href = store.last.href;
			link.textContent = store.last.title;
			cont.append('Continue where you left off: ', link);
		} else {
			cont.textContent = 'Open a lesson and this panel will remember it.';
		}
	}
	// A wall of empty bars is noise on a first visit, so start with them folded.
	const modules = root.querySelector<HTMLDetailsElement>('[data-module-drawer]');
	if (modules) modules.open = Boolean(store.last) || done > 0 || scored.length > 0;
	const list = root.querySelector('[data-module-list]');
	if (list) {
		list.replaceChildren();
		for (const module of MODULES) {
			const { done: moduleDone, total } = doneCount(store, module.id);
			const row = document.createElement('div');
			row.className = 'progress-row';
			const name = document.createElement('a');
			name.href = `/${module.id}/`;
			name.textContent = module.label;
			const meter = document.createElement('div');
			meter.className = 'progress-meter';
			const fill = document.createElement('span');
			fill.style.width = total ? `${Math.round((moduleDone / total) * 100)}%` : '0%';
			meter.append(fill);
			const count = document.createElement('span');
			count.textContent = `${moduleDone}/${total}`;
			row.append(name, meter, count);
			list.append(row);
		}
	}
	const scores = root.querySelector('[data-score-list]');
	if (scores) {
		scores.replaceChildren();
		if (scored.length === 0) {
			scores.textContent = 'No quiz scores yet.';
		} else {
			for (const quiz of scored) {
				const item = store.lessons[quiz.pageId];
				const line = document.createElement('p');
				const link = document.createElement('a');
				link.href = quiz.href;
				link.textContent = quiz.title;
				line.append(link, ` — ${item.score}/${item.total}`);
				scores.append(line);
			}
		}
	}
}

export function paintSidebar(): void {
	const store = loadProgress();
	for (const module of MODULES) {
		const { done, total } = doneCount(store, module.id);
		const group = [...document.querySelectorAll('summary, .large, span')].find((node) =>
			node.textContent?.includes(module.label.split(' · ')[1] ?? '___'),
		);
		void group;
		const links = document.querySelectorAll<HTMLAnchorElement>(`a[href="/${module.id}/"], a[href$="/${module.id}/"]`);
		for (const link of links) {
			if (link.dataset.progressMarked === 'true') {
				const badge = link.querySelector('.nav-progress');
				if (badge) badge.textContent = `${done}/${total}`;
				continue;
			}
			if (!link.closest('nav.sidebar')) continue;
			link.dataset.progressMarked = 'true';
			const badge = document.createElement('span');
			badge.className = 'nav-progress';
			badge.textContent = `${done}/${total}`;
			link.append(' ', badge);
		}
	}
}

export function noteQuizResult(pageId: string, score: number, total: number, title: string, href: string): void {
	recordQuiz(pageId, score, total, title, href);
	paintSidebar();
}
