const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const express = require('express');
const { learningContent } = require('../dist/services/learningContent');
const { createContentRouter } = require('../dist/routes/learning/content');

let server;
let base;
const fixtures = {};
function fixture(language) {
    const source = learningContent[language];
    const word = { id: 1, english: `${language} word`, french: `${language} translation` };
    const verb = { ...Object.values(source.verbById)[0], id: 'shared', infinitive: `${language} verb` };
    const helper = { ...Object.values(source.helpers)[0], title: `${language} helper` };
    const group = { ...source.verbGroups.a1, id: 'a1', title: `${language} group` };
    const grammar = { ...source.grammar[0], id: 'shared', title: `${language} grammar` };
    const phrases = { ...source.phrases[0], id: 'shared', title: `${language} phrases` };
    const reading = { ...source.reading[0], moduleId: 'shared', title: `${language} reading` };
    return {
        exams: [],
        courses: [{ ...source.courses[0], title: `${language} course` }],
        vocabulary: { shared: Array(language === 'fr' ? 1 : 2).fill(word), [`${language}-only`]: [word] },
        modules: [{ ...source.modules[0], id: 'shared', title: `${language} module` }],
        grammar: [grammar, { ...grammar, id: `${language}-only` }],
        phrases: [phrases, { ...phrases, id: `${language}-only` }],
        reading: [reading, { ...reading, moduleId: `${language}-only` }],
        verbGroups: { a1: group, [`${language}-only`]: { ...group, id: `${language}-only` } },
        verbs: { a1: [verb] },
        verbById: { shared: verb, [`${language}-only`]: { ...verb, id: `${language}-only` } },
        verbGroupMap: { shared: 'a1', [`${language}-only`]: 'a1' },
        helpers: { shared: helper, [`${language}-only`]: helper },
    };
}
before(async () => {
    const app = express();
    app.use('/api/learning', require('../dist/routes/learning').default);
    // Separate routers with deliberately colliding IDs model future divergence.
    for (const language of ['fr', 'en']) {
        fixtures[language] = fixture(language);
        app.use(`/fixtures/${language}`, createContentRouter(fixtures[language]));
    }
    app.use((_req, res) => res.send('SPA fallback'));
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    base = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise(resolve => server ? server.close(resolve) : resolve()));
async function get(url, status = 200) {
    const response = await fetch(base + url);
    assert.equal(response.status, status, url);
    assert.match(response.headers.get('content-type'), /application\/json/, url);
    return response.json();
}
const summarize = ({ id, infinitive, translation, type, color }) => ({ id, infinitive, translation, type, color });

for (const language of ['fr', 'en']) {
    test(`${language} scoped endpoints serve only their catalog and preserve response shapes`, async () => {
        const c = learningContent[language];
        const prefix = `/api/learning/${language}`;
        assert.deepEqual(await get(`${prefix}/courses`), c.courses);
        for (const course of c.courses) {
            assert.deepEqual(await get(`${prefix}/courses/${course.level.toLowerCase()}`), course);
        }
        const modules = await get(`${prefix}/vocabulary/modules`);
        assert.deepEqual(modules, c.modules.map(({ id, title, description, icon, color }) => ({
            id, title, description, icon, color, wordCount: (c.vocabulary[id] ?? []).length,
        })));
        assert.deepEqual(await get(`${prefix}/vocabulary/${modules[0].id}`), c.vocabulary[modules[0].id]);
        assert.deepEqual(await get(`${prefix}/lectures/grammar/${c.grammar[0].id}`), c.grammar[0]);
        assert.deepEqual(await get(`${prefix}/lectures/phrases/${c.phrases[0].id}`), c.phrases[0]);
        for (const passage of c.reading) {
            assert.deepEqual(await get(`${prefix}/lectures/reading/${passage.moduleId}`), {
                ...passage, vocabulary: c.vocabulary[passage.moduleId] ?? [],
            });
        }
        for (const [id, helper] of Object.entries(c.helpers)) {
            assert.deepEqual(await get(`${prefix}/verbs/helpers/${id}`), helper);
        }
        assert.deepEqual(await get(`${prefix}/verbs/groups/a1`), { ...c.verbGroups.a1, verbs: c.verbs.a1.map(summarize) });
        const verb = c.verbs.a1[0];
        assert.deepEqual(await get(`${prefix}/verbs/conjugation/${verb.id}`), { ...verb, groupId: c.verbGroupMap[verb.id] });
        assert.deepEqual(await get(`${prefix}/verbs/courses/A2`), {
            level: 'a2', newVerbs: c.verbs.a2.map(summarize),
            reviewVerbs: [{ groupId: 'a1', groupTitle: c.verbGroups.a1.title, verbs: c.verbs.a1.map(summarize) }],
        });
    });

    test(`${language} endpoints reject IDs exclusive to the other real curriculum`, async () => {
        const other = learningContent[language === 'fr' ? 'en' : 'fr'];
        const selected = learningContent[language];
        for (const [route, ownIds, otherIds] of [
            ['lectures/grammar', selected.grammar.map(x => x.id), other.grammar.map(x => x.id)],
            ['lectures/reading', selected.reading.map(x => x.moduleId), other.reading.map(x => x.moduleId)],
            ['verbs/helpers', Object.keys(selected.helpers), Object.keys(other.helpers)],
            ['verbs/conjugation', Object.keys(selected.verbById), Object.keys(other.verbById)],
        ]) {
            const exclusive = otherIds.filter(id => !ownIds.includes(id));
            assert(exclusive.length > 0, route);
            for (const id of exclusive) await get(`/api/learning/${language}/${route}/${id}`, 404);
        }
    });

    test(`${language} overlapping fixture IDs resolve independently across every content type`, async () => {
        const c = fixtures[language];
        const prefix = `/fixtures/${language}`;
        assert.equal((await get(`${prefix}/courses/a1`)).title, `${language} course`);
        assert.equal((await get(`${prefix}/courses`))[0].title, `${language} course`);
        const modules = await get(`${prefix}/vocabulary/modules`);
        assert.equal(modules[0].title, `${language} module`);
        assert.equal(modules[0].wordCount, c.vocabulary.shared.length);
        assert.deepEqual(await get(`${prefix}/vocabulary/shared`), c.vocabulary.shared);
        assert.deepEqual(await get(`${prefix}/lectures/grammar/shared`), c.grammar[0]);
        assert.deepEqual(await get(`${prefix}/lectures/phrases/shared`), c.phrases[0]);
        assert.deepEqual(await get(`${prefix}/lectures/reading/shared`), { ...c.reading[0], vocabulary: c.vocabulary.shared });
        assert.deepEqual(await get(`${prefix}/verbs/helpers/shared`), c.helpers.shared);
        assert.deepEqual(await get(`${prefix}/verbs/conjugation/shared`), { ...c.verbById.shared, groupId: 'a1' });
        assert.equal((await get(`${prefix}/verbs/groups/a1`)).title, `${language} group`);
        assert.equal((await get(`${prefix}/verbs/courses/a2`)).reviewVerbs[0].verbs[0].infinitive, `${language} verb`);
        const otherId = language === 'fr' ? 'en-only' : 'fr-only';
        for (const route of ['vocabulary', 'lectures/grammar', 'lectures/phrases', 'lectures/reading', 'verbs/helpers', 'verbs/conjugation', 'verbs/groups']) {
            await get(`${prefix}/${route}/${otherId}`, 404);
        }
    });
}

test('missing or unsupported language returns 400 without a default or SPA fallback', async () => {
    for (const suffix of ['', '/', '/de/vocabulary/modules', '/FR/vocabulary/modules', '/constructor/vocabulary/modules', '/vocabulary/modules', '?lang=fr']) {
        await get('/api/learning' + suffix, 400);
    }
});

test('unknown routes and prototype property IDs return JSON 404 in both languages', async () => {
    for (const language of ['fr', 'en']) {
        const prefix = `/api/learning/${language}`;
        for (const route of ['courses', 'vocabulary', 'lectures/grammar', 'lectures/phrases', 'lectures/reading', 'verbs/helpers', 'verbs/groups', 'verbs/conjugation', 'verbs/courses']) {
            for (const id of ['missing', 'constructor', '__proto__', 'toString']) {
                await get(`${prefix}/${route}/${id}`, 404);
            }
        }
        await get(`${prefix}/unknown-route`, 404);
    }
});

test('A1 returns full unit and final exams in each language and 404s for invalid units', async () => {
    for (const [language, unit, count] of [['fr', 1, 16], ['fr', 2, 16], ['en', 3, 12], ['en', 1, 12], ['fr', 7, 16], ['fr', 'final', 49], ['en', 'final', 35]]) {
        const response = await fetch(`${base}/api/learning/${language}/exams/a1/${unit}`);
        assert.equal(response.status, 200);
        const exam = await response.json();
        assert.equal(exam.questions.length, count);
        assert.equal(exam.isDemo, false);
        assert.equal(exam.progressVersion, language === 'fr' ? 2 : undefined);
        assert.equal(exam.unit, unit);
    }
    for (const path of ['fr/exams/invalid/1', 'fr/exams/a1/999', 'fr/exams/invalid/final', 'fr/exams/a1/8', 'en/exams/a1/9', 'fr/exams/a1/0', 'fr/exams/a1/01', 'fr/exams/a1/1.0', 'fr/exams/a1/__proto__']) {
        const response = await fetch(`${base}/api/learning/${path}`);
        assert.equal(response.status, 404, path);
        assert.ok((await response.json()).error);
    }
    const unsupported = await fetch(`${base}/api/learning/de/exams/a1/1`);
    assert.equal(unsupported.status, 400);
    assert.ok((await unsupported.json()).error);
});

test('levels without authored final questions return a draft final exam', async () => {
    for (const language of ['en']) {
        const response = await fetch(`${base}/api/learning/${language}/exams/b2/final`);
        assert.equal(response.status, 200);
        const exam = await response.json();
        assert.equal(exam.unit, 'final');
        assert.equal(exam.questions.length, 0);
        assert.equal(exam.isDemo, false);
    }
});


test('French A1 roadmap verb lessons all load six conjugations through the practice API', async () => {
    const prefix = '/api/learning/fr';
    const course = await get(`${prefix}/courses/a1`);
    const steps = course.steps.filter(step => step.type === 'verbs');
    assert.equal(steps.length, 11);
    for (const step of steps) {
        assert.equal(step.path, `/verbs/${step.contentId}/learn`);
        const verb = await get(`${prefix}/verbs/conjugation/${step.contentId}`);
        assert.equal(verb.level, 'A1');
        assert.equal(verb.unit, step.unit);
        assert.equal(verb.groupId, 'a1');
        assert.equal(verb.rows.length, 6);
        assert.ok(verb.rows.every(row => row.present));
    }
});

test('French A2 exams expose practice tasks without affecting the quiz bank or other languages', async () => {
    for (const unit of ['1', 'final']) {
        const exam = await get(`/api/learning/fr/exams/a2/${unit}`);
        assert.equal(exam.progressVersion, 2);
        assert.equal(exam.questions.length, unit === 'final' ? 56 : 17);
        assert.ok(exam.productivePractice.speaking.partnerPrompt);
        assert.ok(exam.productivePractice.writing.criteria.length);
    }
    const english = await get('/api/learning/en/exams/a2/final');
    assert.equal(english.productivePractice, undefined);
});

test('French B1 serves verb usage notes and partner practice through the existing routes', async () => {
    const prefix = '/api/learning/fr';
    const course = await get(`${prefix}/courses/b1`);
    const steps = course.steps.filter(step => step.type === 'verbs');
    assert.equal(steps.length, 9);
    for (const step of steps) {
        assert.equal(step.path, `/verbs/${step.contentId}/learn`);
        const verb = await get(`${prefix}/verbs/conjugation/${step.contentId}`);
        assert.equal(verb.level, 'B1');
        assert.equal(verb.rows.length, 6);
        assert.equal(verb.usageNotes.length, 2);
    }
    const final = await get(`${prefix}/exams/b1/final`);
    assert.equal(final.progressVersion, 2);
    assert.equal(final.questions.length, 42);
    assert.ok(final.productivePractice.speaking.partnerPrompt);
});

test('French B2 verb lessons and exam practice resolve through the live content API', async () => {
    const prefix = '/api/learning/fr';
    const course = await get(`${prefix}/courses/b2`);
    const steps = course.steps.filter(step => step.type === 'verbs');
    assert.equal(steps.length, 9);
    for (const step of steps) {
        assert.equal(step.path, `/verbs/${step.contentId}/learn`);
        const verb = await get(`${prefix}/verbs/conjugation/${step.contentId}`);
        assert.equal(verb.level, 'B2');
        assert.equal(verb.rows.length, 6);
        assert.equal(verb.usageNotes.length, 2);
    }
    const exiger = await get(`${prefix}/verbs/conjugation/b2-exiger`);
    assert.equal(exiger.rows[3].present, 'exigeons');
    assert.equal(exiger.rows[0].sujet, 'j’');
    const final = await get(`${prefix}/exams/b2/final`);
    assert.equal(final.progressVersion, 2);
    assert.equal(final.questions.length, 42);
    assert.ok(final.productivePractice.speaking.partnerPrompt);
});

test('French C1 resolves verb usage notes and the final exam synthesis references', async () => {
    const prefix = '/api/learning/fr';
    const course = await get(`${prefix}/courses/c1`);
    const steps = course.steps.filter(step => step.type === 'verbs');
    assert.equal(steps.length, 9);
    for (const step of steps) {
        assert.equal(step.path, `/verbs/${step.contentId}/learn`);
        const verb = await get(`${prefix}/verbs/conjugation/${step.contentId}`);
        assert.equal(verb.level, 'C1');
        assert.equal(verb.rows.length, 6);
        assert.equal(verb.usageNotes.length, 2);
    }
    const final = await get(`${prefix}/exams/c1/final`);
    assert.equal(final.progressVersion, 2);
    assert.equal(final.questions.length, 49);
    assert.equal(final.productivePractice.sources.length, 3);
});

test('French C2 exposes the final writing dossier and oral sources', async () => {
    const final = await get('/api/learning/fr/exams/c2/final');
    assert.equal(final.progressVersion, 2);
    assert.equal(final.questions.length, 49);
    for (const sources of [final.productivePractice.sources, final.productivePractice.speaking.listeningSources]) {
        assert.equal(sources.length, 4);
        assert.equal(new Set(sources.map(source => source.title)).size, 4);
        assert.ok(sources.every(source => source.text.split(/\s+/).length > 300));
    }
});
