export type Choice = {
	id: string;
	text: string;
	why: string;
};

export type ChoiceQuestion = {
	id: string;
	kind: 'choice';
	prompt: string;
	choices: Choice[];
	answer: string;
};

export type FillQuestion = {
	id: string;
	kind: 'fill';
	prompt: string;
	accept: string[];
	whyRight: string;
	whyWrong: string;
};

export type QuizQuestion = ChoiceQuestion | FillQuestion;

export type LessonQuiz = {
	pageId: string;
	href: string;
	title: string;
	questions: QuizQuestion[];
};

export type ReviewCard = {
	id: string;
	pageId: string;
	href: string;
	lesson: string;
	prompt: string;
	kind: 'choice' | 'fill';
	choices?: { id: string; text: string }[];
	answer: string;
	answerLabel: string;
	explanation: string;
	intervalDays: number;
	due: number;
	reps: number;
};

export type ReviewStore = {
	version: 1;
	cards: Record<string, ReviewCard>;
};
