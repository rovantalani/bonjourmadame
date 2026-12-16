import { unitExamsB1 } from './b1';
import { finalExamsB1 } from './final.b1';
import { productivePracticeB1 } from './productive.b1';
import { unitExamsB2 } from './b2';
import { finalExamsB2 } from './final.b2';
import { productivePracticeB2 } from './productive.b2';
import { unitExamsC1 } from './c1';
import { finalExamsC1 } from './final.c1';
import { productivePracticeC1 } from './productive.c1';
import { unitExamsC2 } from './c2';
import { finalExamsC2 } from './final.c2';
import { productivePracticeC2 } from './productive.c2';
import { unitExamsA2 } from './a2';
import { finalExamsA2 } from './final.a2';
import { productivePracticeA2 } from './productive.a2';
import { unitExams as examsA1 } from './a1';
import { finalExamsA1 } from './final.a1';

const examsA2 = [...unitExamsA2, ...finalExamsA2].map(exam => ({
    ...exam,
    productivePractice: productivePracticeA2[exam.unit],
}));

const examsB1 = [...unitExamsB1, ...finalExamsB1].map(exam => ({
    ...exam,
    productivePractice: productivePracticeB1[exam.unit],
}));

const examsB2 = [...unitExamsB2, ...finalExamsB2].map(exam => ({
    ...exam,
    productivePractice: productivePracticeB2[exam.unit],
}));

const examsC1 = [...unitExamsC1, ...finalExamsC1].map(exam => ({
    ...exam,
    productivePractice: productivePracticeC1[exam.unit],
}));

const examsC2 = [...unitExamsC2, ...finalExamsC2].map(exam => ({
    ...exam,
    productivePractice: productivePracticeC2[exam.unit],
}));

export const unitExams = [...examsA1, ...finalExamsA1, ...examsA2, ...examsB1, ...examsB2, ...examsC1, ...examsC2];
