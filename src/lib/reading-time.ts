export const READ_WPM = 200;
export const SPEAK_WPM = 150;

const EXTRA_MINUTES: Record<string, number> = {
	CodeCell: 3,
	DiagramFrame: 1,
	Stepper: 2,
	TerminalDrill: 2,
	Scenario: 2,
	Quiz: 0,
};

const WIDGETS = [
	'CapacityEstimator',
	'LoadBreak',
	'ThresholdExplorer',
	'GradientExplorer',
	'OverfitExplorer',
	'Tokeniser',
	'EmbeddingExplorer',
	'AttentionStepper',
	'CostCalculator',
	'Sampler',
	'SchemaCheck',
	'ChunkSplitter',
	'MetricsCalculator',
	'RerankView',
	'EvalExplorer',
	'AgentLoop',
	'InjectionSpotter',
	'PermissionScope',
	'CostPerTask',
	'TraceExplorer',
	'VramBudget',
	'PrefillStepper',
	'DockerLayers',
	'LadderChooser',
	'BlockPicker',
	'AcceptanceExercise',
	'GitBranchStepper',
	'RubricChecklist',
];

export interface SectionTime {
	title: string;
	minutes: number;
}

export interface PageTime {
	words: number;
	readMinutes: number;
	listenMinutes: number;
	practiceMinutes: number;
	sections: SectionTime[];
}

function stripCode(source: string): string {
	return source.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, ' ');
}

function wordsIn(source: string): number {
	const text = stripCode(source)
		.replace(/^import .+$/gm, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/[#>*_\-[\]()]/g, ' ');
	return text.match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?/g)?.length ?? 0;
}

function extraMinutes(source: string): number {
	let total = 0;
	for (const [name, minutes] of Object.entries(EXTRA_MINUTES)) {
		const matches = source.match(new RegExp(`<${name}\\b`, 'g'));
		total += (matches?.length ?? 0) * minutes;
	}
	for (const name of WIDGETS) {
		const matches = source.match(new RegExp(`<${name}\\b`, 'g'));
		total += (matches?.length ?? 0) * 2;
	}
	return total;
}

function minutesFor(words: number, extras: number): number {
	return Math.max(1, Math.ceil(words / READ_WPM + extras));
}

export function estimatePage(source: string, quizQuestions = 0): PageTime {
	const body = source.replace(/^---[\s\S]*?---/, '');
	const words = wordsIn(body);
	const practiceMinutes = extraMinutes(body) + (quizQuestions > 0 ? Math.max(2, Math.ceil(quizQuestions * 0.75)) : 0);
	const sections: SectionTime[] = [];
	const parts = body.split(/^## /m).slice(1);
	for (const part of parts) {
		const newline = part.indexOf('\n');
		const title = (newline === -1 ? part : part.slice(0, newline)).trim();
		const sectionWords = wordsIn(part);
		sections.push({ title, minutes: minutesFor(sectionWords, extraMinutes(part)) });
	}
	return {
		words,
		readMinutes: Math.max(1, Math.ceil(words / READ_WPM)),
		listenMinutes: Math.max(1, Math.ceil(words / SPEAK_WPM)),
		practiceMinutes,
		sections,
	};
}

export function formatMinutes(minutes: number): string {
	return `${minutes} min`;
}
