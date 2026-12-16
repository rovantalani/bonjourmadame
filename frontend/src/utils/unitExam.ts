import { gradeAnswer } from './answerValidator';

export interface ExamQuestion {
    id: string;
    sourceStepId: string;
    prompt: string;
    context?: string;
    options?: string[];
    answers: string[];
    explanation: string;
}
interface ExamPracticeTask {
    prompt: string;
    target: string;
    criteria: string[];
}

export interface ExamProductivePractice {
    sources?: { title: string; text: string }[];
    speaking: ExamPracticeTask & {
        partnerPrompt: string;
        listeningSources?: { title: string; text: string }[];
    };
    writing: ExamPracticeTask;
}

export interface ExamData {
    level: string;
    unit: number | 'final';
    isDemo: boolean;
    passPercent: number;
    progressVersion?: number;
    questions: ExamQuestion[];
    productivePractice?: ExamProductivePractice;
}

export function scoreExam(exam: ExamData, answers: Record<string, string>) {
    const results = exam.questions.map(question => {
        const answer = answers[question.id] ?? '';
        const correct = !!answer.trim() && question.answers.some(expected =>
            question.options ? answer === expected : gradeAnswer(answer, expected) !== 'wrong');
        return { question, answer, correct };
    });
    const correct = results.filter(result => result.correct).length;
    const percent = results.length ? correct / results.length * 100 : 0;
    return { results, correct, percent, passed: results.length > 0 && percent >= exam.passPercent };
}
