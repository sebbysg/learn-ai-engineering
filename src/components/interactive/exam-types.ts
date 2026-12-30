export type ExamChoice = {
	id: string;
	text: string;
};

export type ExamQuestion = {
	id: string;
	topic: string;
	prompt: string;
	choices: ExamChoice[];
	answer: string;
	explanation: string;
	href: string;
	lesson: string;
};

export type Exam = {
	id: string;
	title: string;
	minutes: number;
	questions: ExamQuestion[];
};
