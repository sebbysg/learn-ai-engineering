const STORE_KEY = 'learn-ai-engineering:read-aloud:v1';
const SKIP_SELECTOR =
	'pre, code, svg, .ix, .diagram-frame, iframe, .time-badge, .read-aloud, .lae-mod-banner, .lae-hero, .lae-tracks, .lae-finder, [data-quiz] .ix-feedback, script, style';

interface Saved {
	voice?: string;
	speed?: number;
}

function loadSaved(): Saved {
	try {
		return JSON.parse(localStorage.getItem(STORE_KEY) || '{}') as Saved;
	} catch {
		return {};
	}
}

function saveSaved(saved: Saved): void {
	try {
		localStorage.setItem(STORE_KEY, JSON.stringify(saved));
	} catch {
		// Ignore storage failures.
	}
}

function sentences(text: string): string[] {
	return text
		.split(/(?<=[.!?])\s+/)
		.map((part) => part.trim())
		.filter(Boolean);
}

function isSkipped(node: Node): boolean {
	const element = node instanceof Element ? node : node.parentElement;
	return Boolean(element?.closest(SKIP_SELECTOR));
}

function skipSubtree(walker: TreeWalker, container: HTMLElement): HTMLElement | null {
	let next = walker.nextNode() as HTMLElement | null;
	while (next && container.contains(next)) next = walker.nextNode() as HTMLElement | null;
	return next;
}

function collect(root: HTMLElement): { text: string; node: HTMLElement | null; skip?: string }[] {
	const items: { text: string; node: HTMLElement | null; skip?: string }[] = [];
	const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
	let current = walker.nextNode() as HTMLElement | null;
	while (current) {
		if (current.matches('pre, .diagram-frame, iframe')) {
			items.push({ text: current.matches('pre') ? 'Code example skipped.' : 'Diagram skipped.', node: current, skip: 'skip' });
			current = skipSubtree(walker, current);
			continue;
		}
		if (current.matches('.lae-concept-card')) {
			const caption = current.querySelector('figcaption')?.textContent?.replace(/\s+/g, ' ').trim();
			const title = current.querySelector('.lae-concept-head strong')?.textContent?.replace(/\s+/g, ' ').trim();
			const summary = caption || title;
			if (summary) {
				items.push({ text: `Diagram: ${summary}`, node: current });
			} else {
				items.push({ text: 'Diagram skipped.', node: current, skip: 'skip' });
			}
			current = skipSubtree(walker, current);
			continue;
		}
		if (current.matches('[data-quiz], .lae-mod-banner, .lae-hero, .lae-tracks, .lae-finder')) {
			current = skipSubtree(walker, current);
			continue;
		}
		if (current.matches('.ix')) {
			items.push({ text: 'Interactive exercise skipped.', node: current, skip: 'skip' });
			current = skipSubtree(walker, current);
			continue;
		}
		if (current.matches('h2, h3, p, li') && !isSkipped(current) && current.closest('.sl-markdown-content, [data-quiz]')) {
			const clone = current.cloneNode(true) as HTMLElement;
			clone.querySelectorAll('.time-badge, .read-from-here').forEach((node) => node.remove());
			const text = clone.innerText.replace(/\s+/g, ' ').trim();
			if (text) {
				for (const sentence of sentences(text)) items.push({ text: sentence, node: current });
			}
		}
		current = walker.nextNode() as HTMLElement | null;
	}
	const quiz = document.querySelector('[data-quiz]');
	if (quiz) {
		for (const prompt of quiz.querySelectorAll('form p')) {
			const text = prompt.textContent?.replace(/\s+/g, ' ').trim();
			if (text) items.push({ text, node: prompt as HTMLElement });
		}
	}
	return items;
}

function pickVoice(voices: SpeechSynthesisVoice[], saved?: string): SpeechSynthesisVoice | undefined {
	return (
		voices.find((voice) => voice.name === saved) ||
		voices.find((voice) => voice.lang.toLowerCase().startsWith('en') && voice.default) ||
		voices.find((voice) => voice.lang.toLowerCase().startsWith('en')) ||
		voices[0]
	);
}

export function mountReadAloud(): void {
	const root = document.querySelector<HTMLElement>('[data-read-aloud]');
	if (!root || root.dataset.ready === 'true') return;
	root.dataset.ready = 'true';
	const missing = root.querySelector<HTMLElement>('[data-read-missing]');
	const controls = root.querySelector<HTMLElement>('[data-read-controls]');
	const status = root.querySelector<HTMLElement>('[data-read-status]');
	const speedSelect = root.querySelector<HTMLSelectElement>('[data-read-speed]');
	const voiceSelect = root.querySelector<HTMLSelectElement>('[data-read-voice]');
	if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
		if (missing) missing.hidden = false;
		if (controls) controls.hidden = true;
		return;
	}

	const saved = loadSaved();
	if (speedSelect && saved.speed) speedSelect.value = String(saved.speed);
	let queue: { text: string; node: HTMLElement | null }[] = [];
	let index = 0;
	let speaking = false;

	const setStatus = (message: string) => {
		if (status) status.textContent = message;
	};

	const fillVoices = () => {
		if (!voiceSelect) return;
		const voices = speechSynthesis.getVoices();
		voiceSelect.replaceChildren();
		for (const voice of voices) {
			const option = document.createElement('option');
			option.value = voice.name;
			option.textContent = `${voice.name} (${voice.lang})`;
			voiceSelect.append(option);
		}
		if (voices.length === 0) {
			const option = document.createElement('option');
			option.value = '';
			option.textContent = 'Browser default';
			voiceSelect.append(option);
		}
		const chosen = pickVoice(voices, saved.voice);
		if (chosen) voiceSelect.value = chosen.name;
	};
	fillVoices();
	speechSynthesis.addEventListener('voiceschanged', fillVoices);

	const clearHighlight = () => {
		for (const node of document.querySelectorAll('.read-aloud-active')) node.classList.remove('read-aloud-active');
	};

	const updateListenTime = () => {
		const badge = document.querySelector<HTMLElement>('[data-time-estimate]');
		const listen = document.querySelector<HTMLElement>('[data-listen-time]');
		if (!badge || !listen) return;
		const words = Number(badge.dataset.words || 0);
		const speed = Number(speedSelect?.value || 1);
		const minutes = Math.max(1, Math.ceil(words / (150 * speed)));
		listen.textContent = `Listen ${minutes} min`;
	};
	updateListenTime();

	const speakNext = () => {
		if (!speaking) return;
		const item = queue[index];
		if (!item) {
			speaking = false;
			clearHighlight();
			setStatus('Finished reading.');
			return;
		}
		clearHighlight();
		if (item.node) {
			item.node.classList.add('read-aloud-active');
			const reduceMotion =
				document.documentElement.dataset.motion === 'reduced' ||
				window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			item.node.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
		}
		const utterance = new SpeechSynthesisUtterance(item.text);
		utterance.rate = Number(speedSelect?.value || 1);
		const voice = speechSynthesis.getVoices().find((entry) => entry.name === voiceSelect?.value);
		if (voice) utterance.voice = voice;
		utterance.onend = () => {
			index += 1;
			speakNext();
		};
		setStatus(item.text);
		speechSynthesis.speak(utterance);
	};

	const start = (from?: HTMLElement) => {
		speechSynthesis.cancel();
		const article = document.querySelector<HTMLElement>('.sl-markdown-content') ?? document.body;
		queue = collect(article);
		index = 0;
		if (from) {
			const found = queue.findIndex((item) => item.node === from || from.contains(item.node));
			if (found >= 0) index = found;
		}
		speaking = true;
		speakNext();
	};

	root.querySelector('[data-read-play]')?.addEventListener('click', () => start());
	root.querySelector('[data-read-pause]')?.addEventListener('click', () => {
		speechSynthesis.pause();
		setStatus('Paused.');
	});
	root.querySelector('[data-read-resume]')?.addEventListener('click', () => {
		speechSynthesis.resume();
		setStatus('Resumed.');
	});
	root.querySelector('[data-read-stop]')?.addEventListener('click', () => {
		speaking = false;
		speechSynthesis.cancel();
		clearHighlight();
		setStatus('Stopped.');
	});
	speedSelect?.addEventListener('change', () => {
		saveSaved({ voice: voiceSelect?.value, speed: Number(speedSelect.value) });
		updateListenTime();
	});
	voiceSelect?.addEventListener('change', () => {
		saveSaved({ voice: voiceSelect.value, speed: Number(speedSelect?.value || 1) });
	});

	for (const heading of document.querySelectorAll<HTMLElement>('.sl-markdown-content h2')) {
		if (heading.closest('.ix, .diagram-frame, .lae-concept-card, .lae-mod-banner, .lae-hero, .lae-tracks, .lae-finder, [data-quiz]')) continue;
		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'read-from-here';
		button.textContent = 'Play from here';
		button.setAttribute('aria-label', `Play from here: ${heading.textContent?.trim() || 'this section'}`);
		button.addEventListener('click', () => start(heading));
		// Sit beside the time badge, so the button is not read as part of the heading.
		const anchor = heading.closest('.sl-heading-wrapper') ?? heading;
		const badge = anchor.nextElementSibling;
		(badge?.matches('.time-badge') ? badge : anchor).after(button);
	}
}
