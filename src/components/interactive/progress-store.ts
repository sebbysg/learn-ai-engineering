export const PROGRESS_KEY = 'learn-ai-engineering:progress:v1';

export interface LessonProgress {
	done: boolean;
	manual: boolean;
	score?: number;
	total?: number;
	title: string;
	href: string;
	module: string;
	updatedAt: string;
}

export interface ProgressStore {
	version: 1;
	lessons: Record<string, LessonProgress>;
	last?: { pageId: string; href: string; title: string };
	rubrics?: Record<string, Record<string, boolean>>;
}

function emptyStore(): ProgressStore {
	return { version: 1, lessons: {} };
}

export function loadProgress(): ProgressStore {
	try {
		const raw = localStorage.getItem(PROGRESS_KEY);
		if (!raw) return emptyStore();
		const parsed = JSON.parse(raw) as ProgressStore;
		if (!parsed || parsed.version !== 1 || typeof parsed.lessons !== 'object') return emptyStore();
		return parsed;
	} catch {
		return emptyStore();
	}
}

export function saveProgress(store: ProgressStore): void {
	try {
		localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
	} catch {
		// Ignore quota errors.
	}
}

export function moduleOf(pageId: string): string {
	const match = pageId.match(/^(\d{2}-[^/]+)/);
	if (match) return match[1];
	if (pageId === 'system-design' || pageId.startsWith('system-design/')) return 'system-design';
	return 'other';
}

export function touchLesson(pageId: string, title: string, href: string): void {
	if (!pageId || pageId === 'index' || pageId === 'review') return;
	const store = loadProgress();
	store.last = { pageId, href, title };
	const existing = store.lessons[pageId];
	if (!existing) {
		store.lessons[pageId] = {
			done: false,
			manual: false,
			title,
			href,
			module: moduleOf(pageId),
			updatedAt: new Date().toISOString(),
		};
	} else {
		existing.title = title;
		existing.href = href;
	}
	saveProgress(store);
}

export function recordQuiz(pageId: string, score: number, total: number, title: string, href: string): void {
	const store = loadProgress();
	const existing = store.lessons[pageId];
	const passed = total > 0 && score === total;
	store.lessons[pageId] = {
		done: passed || Boolean(existing?.manual) || Boolean(existing?.done),
		manual: Boolean(existing?.manual),
		score,
		total,
		title,
		href,
		module: moduleOf(pageId),
		updatedAt: new Date().toISOString(),
	};
	saveProgress(store);
}

export function loadRubric(rubricId: string): Record<string, boolean> {
	return loadProgress().rubrics?.[rubricId] ?? {};
}

export function setRubricItem(rubricId: string, itemId: string, checked: boolean): void {
	const store = loadProgress();
	const rubric = { ...(store.rubrics?.[rubricId] ?? {}) };
	rubric[itemId] = checked;
	store.rubrics = { ...(store.rubrics ?? {}), [rubricId]: rubric };
	saveProgress(store);
}

export function setManualDone(pageId: string, done: boolean, title: string, href: string): void {
	const store = loadProgress();
	const existing = store.lessons[pageId];
	store.lessons[pageId] = {
		done,
		manual: done,
		score: existing?.score,
		total: existing?.total,
		title,
		href,
		module: moduleOf(pageId),
		updatedAt: new Date().toISOString(),
	};
	saveProgress(store);
}
