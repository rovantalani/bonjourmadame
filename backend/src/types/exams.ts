import type { CourseLevel } from './courses';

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

export interface UnitExam {
    level: CourseLevel;
    unit: number | 'final';
    isDemo: boolean;
    passPercent: number;
    questions: ExamQuestion[];
    productivePractice?: ExamProductivePractice;
}
