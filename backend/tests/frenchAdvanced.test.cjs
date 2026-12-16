const { test } = require('node:test');
const assert = require('node:assert/strict');
const { learningContent } = require('../dist/services/learningContent');
const { writingLessons } = require('../dist/services/writing/lessons');
const { speakingLessons } = require('../dist/services/speaking/lessons');
const { verbsData, verbById } = require('../dist/content/fr/verbs');
const fr = learningContent.fr;
for (const level of ['B1', 'B2', 'C1', 'C2']) {
    test(`${level}: all seven units pair readings with vocabulary and end in a published exam`, () => {
        const course = fr.courses.find(course => course.level === level);
        assert.equal(course.units.length, 8);
        assert.equal(fr.reading.filter(item => item.level === level).length, 28);
        assert.equal(fr.grammar.filter(item => item.level === level).length, 21);
        assert.equal(fr.modules.filter(item => item.level === level).length, 46);
        for (let unit = 1; unit <= 7; unit++) {
            const steps = course.steps.filter(step => step.unit === unit);
            assert.equal(steps.at(-1).type, 'exams');
            assert.equal(steps.at(-1).available, true);
            const readings = steps.filter(step => step.type === 'reading');
            assert.equal(readings.length, 4);
            for (const step of readings) {
                const next = steps[steps.indexOf(step) + 1];
                assert.equal(next.type, 'vocabulary');
                assert.equal(next.contentId, step.contentId);
                assert.ok(fr.vocabulary[step.contentId]?.length);
            }
        }
        const exams = fr.exams.filter(exam => exam.level === level);
        assert.equal(exams.length, 8);
        assert.equal(exams.find(exam => exam.unit === 'final').questions.length, { B1: 42, B2: 42, C1: 49, C2: 49 }[level]);
        assert.ok(exams.every(exam => !exam.isDemo && exam.questions.length >= 12));
    });
    test(`${level}: writing has the actual reference texts and speaking activities stay level-scoped`, () => {
        for (const catalog of [writingLessons.fr, speakingLessons.fr]) {
            const lessons = catalog.filter(item => item.level === level && !item.listeningQuestions);
            assert.deepEqual(lessons.map(item => item.unit), [1, 2, 3, 4, 5, 6, 7]);
            assert.equal(new Set(catalog.map(item => item.id)).size, catalog.length);
        }
        for (const lesson of writingLessons.fr.filter(item => item.level === level)) {
            const expected = fr.reading.filter(item => item.level === level && item.unit === lesson.unit)
                .map(item => ({ title: item.title, text: item.paragraphs.join('\n\n') }));
            for (const source of lesson.sources ?? []) {
                if (level === 'C1' && lesson.unit === 4 && ['Ancienne notice du musée', 'Proposition de notice du groupe de travail'].includes(source.title)) {
                    assert.match(source.text, /[Tt]ambour/);
                } else if (level === 'B2' && lesson.unit === 4 && source.title === 'Consommation d’électricité dans deux écoles municipales') {
                    assert.match(source.text, /Données fictives/);
                } else {
                    assert.ok(expected.some(item => item.title === source.title && item.text === source.text));
                }
            }
        }
        for (const verb of verbsData[level.toLowerCase()]) {
            assert.equal(verbById[verb.id].level, level);
            assert.ok(verb.id.startsWith(level.toLowerCase() + '-'));
        }
    });
}
test('C1 arbitrer elides je and preserves the six present forms', () => {
    const verb = verbsData.c1.find(verb => verb.id === 'c1-arbitrer');
    assert.equal(verb.rows[0].sujet, 'j’');
    assert.deepEqual(verb.rows.map(row => row.present), ['arbitre', 'arbitres', 'arbitre', 'arbitrons', 'arbitrez', 'arbitrent']);
    assert.equal(verb.rows[0].passeSimple, 'arbitrai');
});
test('French B1 standalone exam questions have unique prompts with context and optional productive practice', () => {
    const exams = fr.exams.filter(exam => exam.level === 'B1');
    assert.deepEqual(exams.map(exam => exam.questions.length), [18, 18, 18, 18, 18, 18, 18, 42]);
    const questions = exams.flatMap(exam => exam.questions);
    assert.equal(new Set(questions.map(q => JSON.stringify([q.prompt, q.context ?? '']))).size, questions.length);
    for (const exam of exams) {
        assert.ok(exam.productivePractice.speaking.partnerPrompt);
        assert.equal(exam.productivePractice.writing.criteria.length, 4);
    }
    const comprehension = exams.flatMap(exam => exam.questions.slice(0, exam.unit === 'final' ? 2 : 4));
    assert(comprehension.every(q => q.context && new Set(q.options).size === 3));
});

test('French B1 vocabulary targets are distinct from the rebuilt A1 and A2', () => {
    const key = french => french.normalize('NFC').toLowerCase().replace(/’/g, "'").trim()
        .replace(/^(?:(?:un|une|le|la|les|du|des|de la) |(?:l'|de l'))/, '');
    const earlier = new Set(fr.modules.filter(module => ['A1', 'A2'].includes(module.level))
        .flatMap(module => fr.vocabulary[module.id].map(word => key(word.french))));
    const b1 = fr.modules.filter(module => module.level === 'B1')
        .flatMap(module => fr.vocabulary[module.id].map(word => key(word.french)));
    assert.equal(b1.length, 241);
    assert.equal(new Set(b1).size, b1.length);
    assert.deepEqual(b1.filter(word => earlier.has(word)), []);
});

test('French B2 has 248 distinct vocabulary targets beyond rebuilt A1–B1', () => {
    const key = french => french.normalize('NFC').toLowerCase().replace(/’/g, "'").trim()
        .replace(/^(?:(?:un|une|le|la|les|du|des|de la) |(?:l'|de l'))/, '');
    const earlier = new Set(fr.modules.filter(module => ['A1', 'A2', 'B1'].includes(module.level))
        .flatMap(module => fr.vocabulary[module.id].map(word => key(word.french))));
    const b2 = fr.modules.filter(module => module.level === 'B2')
        .flatMap(module => fr.vocabulary[module.id].map(word => key(word.french)));
    assert.equal(b2.length, 248);
    assert.equal(new Set(b2).size, b2.length);
    assert.deepEqual(b2.filter(word => earlier.has(word)), []);
});

test('French B2 comprehension has distinct, machine-gradeable questions and optional productive practice', () => {
    const exams = fr.exams.filter(exam => exam.level === 'B2');
    assert.deepEqual(exams.map(exam => exam.questions.length), [18, 18, 18, 18, 18, 18, 18, 42]);
    for (const exam of exams) {
        assert.ok(exam.productivePractice.speaking.partnerPrompt);
        assert.equal(exam.productivePractice.writing.criteria.length, 4);
        for (const question of exam.questions) {
            assert.equal(new Set(question.options).size, 3);
            assert.ok(question.options.includes(question.answers[0]));
        }
    }
    const questions = exams.flatMap(exam => exam.questions);
    assert.equal(new Set(questions.map(q => JSON.stringify([q.prompt, q.context ?? '']))).size, questions.length);
});

for (const [level, earlierLevels] of [['C1', ['A1', 'A2', 'B1', 'B2']], ['C2', ['A1', 'A2', 'B1', 'B2', 'C1']]]) {
    test(`French ${level} has 248 distinct vocabulary targets beyond the earlier levels`, () => {
        const key = french => french.normalize('NFC').toLowerCase().replace(/’/g, "'").trim()
            .replace(/^(?:(?:un|une|le|la|les|du|des|de la) |(?:l'|de l'))/, '');
        const earlier = new Set(fr.modules.filter(module => earlierLevels.includes(module.level))
            .flatMap(module => fr.vocabulary[module.id].map(word => key(word.french))));
        const current = fr.modules.filter(module => module.level === level)
            .flatMap(module => fr.vocabulary[module.id].map(word => key(word.french)));
        assert.equal(current.length, 248);
        assert.equal(new Set(current).size, current.length);
        assert.deepEqual(current.filter(word => earlier.has(word)), []);
    });
}

test('French C1 exams have unique gradeable questions and reference documents for the final synthesis', () => {
    const exams = fr.exams.filter(exam => exam.level === 'C1');
    assert.deepEqual(exams.map(exam => exam.questions.length), [18, 18, 18, 18, 18, 18, 18, 49]);
    const questions = exams.flatMap(exam => exam.questions);
    assert.equal(new Set(questions.map(q => JSON.stringify([q.prompt, q.context ?? '']))).size, questions.length);
    for (const question of questions) {
        assert.equal(new Set(question.options).size, 3);
        assert.ok(question.options.includes(question.answers[0]));
    }
    const final = exams.at(-1);
    assert.equal(final.productivePractice.sources.length, 3);
    assert.equal(new Set(final.productivePractice.sources.map(source => source.text)).size, 3);
    assert.ok(exams.every(exam => exam.productivePractice.speaking.partnerPrompt));
});

test('French C2 exams use grounded comprehension choices and targeted grammar fills', () => {
    const course = fr.courses.find(course => course.level === 'C2');
    const exams = fr.exams.filter(exam => exam.level === 'C2');
    assert.deepEqual(exams.map(exam => exam.questions.length), [18, 18, 18, 18, 18, 18, 18, 49]);
    const questions = exams.flatMap(exam => exam.questions);
    assert.equal(new Set(questions.map(q => JSON.stringify([q.prompt, q.context ?? '']))).size, questions.length);
    assert.equal(questions.filter(q => !q.options).length, 52);
    for (const question of questions) {
        assert.ok(course.steps.some(step => step.id === question.sourceStepId));
        if (question.options) {
            assert.equal(new Set(question.options).size, 3);
            assert.ok(question.options.includes(question.answers[0]));
        } else {
            assert.ok(question.answers.every(answer => /\p{L}/u.test(answer)));
        }
        if (question.id.includes('-source')) assert.ok(question.context);
    }
    assert.ok(exams.every(exam => exam.productivePractice.speaking.partnerPrompt));
});

test('French C2 nuancer preserves the cedilla before a and o', () => {
    const verb = verbById['c2-nuancer'];
    assert.equal(verb.rows[3].present, 'nuançons');
    assert.equal(verb.rows[0].imparfait, 'nuançais');
    assert.equal(verb.rows[0].passeSimple, 'nuançai');
    assert.equal(verb.rows[3].subjonctifPresent, 'nuancions');
});
