import type { ReviewCard, ReviewStore } from './types';

export const REVIEW_KEY = 'learn-ai-engineering:review:v1';

const DAY = 24 * 60 * 60 * 1000;
const INTERVALS = [1, 3, 7, 16, 35];

function emptyStore(): ReviewStore {
	return { version: 1, cards: {} };
}

export function loadStore(): ReviewStore {
	try {
		const raw = localStorage.getItem(REVIEW_KEY);
		if (!raw) return emptyStore();
		const parsed = JSON.parse(raw) as ReviewStore;
		if (!parsed || parsed.version !== 1 || typeof parsed.cards !== 'object') return emptyStore();
		return parsed;
	} catch {
		return emptyStore();
	}
}

export function saveStore(store: ReviewStore): void {
	try {
		localStorage.setItem(REVIEW_KEY, JSON.stringify(store));
	} catch {
		// Private mode or a full quota should not break the lesson.
	}
}

export function rememberMiss(card: Omit<ReviewCard, 'intervalDays' | 'due' | 'reps'>): void {
	const store = loadStore();
	const existing = store.cards[card.id];
	store.cards[card.id] = {
		...card,
		intervalDays: 0,
		due: Date.now(),
		reps: existing ? existing.reps : 0,
	};
	saveStore(store);
}

export function dueCards(now = Date.now()): ReviewCard[] {
	return Object.values(loadStore().cards)
		.filter((card) => card.due <= now)
		.sort((a, b) => a.due - b.due);
}

export function upcomingCount(now = Date.now()): number {
	return Object.values(loadStore().cards).filter((card) => card.due > now).length;
}

export function markReviewed(id: string, correct: boolean): void {
	const store = loadStore();
	const card = store.cards[id];
	if (!card) return;
	if (!correct) {
		card.intervalDays = 0;
		card.due = Date.now();
		card.reps = 0;
	} else {
		const next = INTERVALS[Math.min(card.reps, INTERVALS.length - 1)];
		card.reps += 1;
		card.intervalDays = next;
		card.due = Date.now() + next * DAY;
		if (card.reps >= INTERVALS.length) {
			delete store.cards[id];
			saveStore(store);
			return;
		}
	}
	saveStore(store);
}

export function resetStore(): void {
	try {
		localStorage.removeItem(REVIEW_KEY);
	} catch {
		// Ignore storage failures.
	}
}

export function exportStore(): string {
	return JSON.stringify(loadStore(), null, 2);
}

export function normalizeAnswer(value: string): string {
	return value
		.trim()
		.toLowerCase()
		.replace(/[`'"]/g, '')
		.replace(/\s+/g, ' ');
}
