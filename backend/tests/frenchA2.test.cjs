const { test } = require('node:test');
const assert = require('node:assert/strict');
const { learningContent } = require('../dist/services/learningContent');
const { writingLessons } = require('../dist/services/writing/lessons');
const { speakingLessons } = require('../dist/services/speaking/lessons');
const { verbsA2 } = require('../dist/content/fr/verbs/a2');
const fr = learningContent.fr;
const course = fr.courses.find(course => course.level === 'A2');

test('French A2 readings pair with vocabulary before each unit exam', () => {
    assert.equal(course.units.length, 8);
    assert.equal(fr.reading.filter(passage => passage.level === 'A2').length, 28);
    for (let unit = 1; unit <= 7; unit++) {
        const steps = course.steps.filter(step => step.unit === unit);
        assert.equal(steps.at(-1).type, 'exams');
        const readings = steps.filter(step => step.type === 'reading');
        assert.equal(readings.length, 4);
        for (const step of readings) {
            const next = steps[steps.indexOf(step) + 1];
            assert.equal(next.type, 'vocabulary');
            assert.equal(next.contentId, step.contentId);
            assert.ok(fr.vocabulary[step.contentId].length);
        }
    }
    assert.equal(fr.exams.filter(exam => exam.level === 'A2').reduce((sum, exam) => sum + exam.questions.length, 0), 175);
});

test('French content IDs remain unique across levels and verb lookups keep their level', () => {
    for (const kind of ['grammar', 'phrases', 'reading', 'modules']) {
        const ids = fr[kind].map(item => item.id ?? item.moduleId);
        assert.equal(new Set(ids).size, ids.length, kind);
    }
    const { verbById, verbsData } = require('../dist/content/fr/verbs');
    const all = Object.values(verbsData).flat();
    assert.equal(new Set(all.map(verb => verb.id)).size, all.length);
    for (const verb of verbsA2) assert.equal(verbById[verb.id].level, 'A2');
    assert.equal(verbById['a2-savoir'].level, 'A2');
    assert.equal(verbById['a2-se-sentir'].level, 'A2');
});

test('French A2 writing and speaking are registered alongside A1 with unique IDs', () => {
    for (const catalog of [writingLessons.fr, speakingLessons.fr]) {
        assert.ok(catalog.some(lesson => lesson.level === 'A1'));
        const lessons = catalog.filter(lesson => lesson.level === 'A2' && !lesson.listeningQuestions);
        assert.deepEqual(lessons.map(lesson => lesson.unit), [1, 2, 3, 4, 5, 6, 7]);
        assert.equal(new Set(catalog.map(lesson => lesson.id)).size, catalog.length);
    }
});

test('A2 reflexive conjugations elide before vowel-initial auxiliaries', () => {
    const rows = verbsA2.find(verb => verb.id === 'a2-se-sentir').rows;
    assert.equal(rows[1].passeCompose, 't’es senti(e)');
    assert.equal(rows[2].passeCompose, 's’est senti(e)');
    assert.equal(rows[0].plusQueParfait, 'm’étais senti(e)');
});

test('French A2 vocabulary introduces distinct entries beyond the rebuilt A1', () => {
    const key = french => french.normalize('NFC').toLowerCase().replace(/’/g, "'").trim();
    const wordsAt = level => fr.modules.filter(module => module.level === level)
        .flatMap(module => fr.vocabulary[module.id].map(word => key(word.french)));
    const a1 = new Set(wordsAt('A1'));
    const a2 = wordsAt('A2');
    assert.equal(a2.length, 248);
    assert.equal(new Set(a2).size, a2.length);
    assert.deepEqual(a2.filter(word => a1.has(word)), []);
});

test('French A2 exam banks use distinct questions and each has a teacher or partner practice task', () => {
    const exams = fr.exams.filter(exam => exam.level === 'A2');
    assert.deepEqual(exams.map(exam => exam.questions.length), [17, 17, 17, 17, 17, 17, 17, 56]);
    const questions = exams.flatMap(exam => exam.questions);
    const keys = new Set(questions.map(q => JSON.stringify([q.prompt, q.context ?? ''])));
    assert.equal(keys.size, questions.length);
    for (const { productivePractice: { speaking, writing } } of exams) {
        assert.ok(speaking.prompt && speaking.partnerPrompt && speaking.target && speaking.criteria.length);
        assert.ok(writing.prompt && writing.target && writing.criteria.length);
    }
});
