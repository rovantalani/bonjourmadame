import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSpeech } from '../hooks/useSpeech';
import { useLearning } from '../context/LearningContext';
import { useLearningNavigate } from '../hooks/useLearningNavigation';
import { examProgressPath, recordQuizPass, setContentStatus, getContentStatus } from '../utils/courseProgress';
import { scoreExam, type ExamData, type ExamProductivePractice } from '../utils/unitExam';
import './UnitExam.css';

export default function UnitExam() {
    const { level = '', unit = '' } = useParams();
    const { language, courses } = useLearning();
    return <ExamAttempt key={`${language}/${level}/${unit}`} language={language} level={level} unit={unit}
        unitTitle={courses.find(course => course.level.toLowerCase() === level.toLowerCase())?.units?.find(item => unit === 'final' ? item.kind === 'final-exam' : String(item.number) === unit)?.title} />;
}

function QuestionContext({ context, repeated, french }: { context?: string; repeated: boolean; french: boolean }) {
    if (!context) return null;
    const passage = <blockquote>{context}</blockquote>;
    return repeated
        ? <details className="exam-repeat-context">
            <summary>{french ? 'Relire le texte' : 'Read the passage again'}</summary>
            {passage}
        </details>
        : passage;
}

function PracticeAudio({ title, text }: { title: string; text: string }) {
    const { speak, stop, speaking, supported } = useSpeech();
    return <li>
        <span lang="fr">{title}</span>{' '}
        {supported && <button type="button" aria-label={`${speaking ? 'Stop' : 'Play'} ${title}`}
            onClick={() => speaking ? stop() : speak(text, 'fr-FR')}>
            {speaking ? 'Stop' : 'Play'}
        </button>}
        <details className="exam-repeat-context">
            <summary>{supported ? 'Read transcript' : 'Read transcript · Audio unavailable'}</summary>
            <blockquote lang="fr">{text}</blockquote>
        </details>
    </li>;
}

function ProductivePractice({ speaking, writing, sources }: ExamProductivePractice) {
    return <details className="exam-notice">
        <summary>Speaking and writing practice</summary>
        <p>Use these tasks with a teacher or practice partner. They are separate from the quiz score.</p>
        <h2>Speaking · {speaking.target}</h2>
        <p>{speaking.prompt}</p>
        {speaking.listeningSources && <ol>{speaking.listeningSources.map(source =>
            <PracticeAudio key={source.title} {...source} />)}
        </ol>}
        <details><summary>Prompt for your practice partner</summary><p>{speaking.partnerPrompt}</p></details>
        <ul>{speaking.criteria.map(criterion => <li key={criterion}>{criterion}</li>)}</ul>
        <h2>Writing · {writing.target}</h2>
        <p>{writing.prompt}</p>
        {sources?.map(source => <details className="exam-repeat-context" key={source.title}>
            <summary>{source.title}</summary>
            <blockquote lang="fr">{source.text}</blockquote>
        </details>)}
        <ul>{writing.criteria.map(criterion => <li key={criterion}>{criterion}</li>)}</ul>
    </details>;
}

function ExamAttempt({ language, level, unit, unitTitle }: {
    language: 'fr' | 'en'; level: string; unit: string; unitTitle?: string;
}) {
    const french = language === 'en';
    const navigate = useLearningNavigate();
    const [exam, setExam] = useState<ExamData | null>(null);
    const [error, setError] = useState(false);
    const [retryLoad, setRetryLoad] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [result, setResult] = useState<ReturnType<typeof scoreExam> | null>(null);
    const resultHeading = useRef<HTMLHeadingElement>(null);
    const isFinal = unit === 'final';
    const title = isFinal ? (french ? `Examen final ${level.toUpperCase()}` : `${level.toUpperCase()} final exam`) :
        (french ? `Examen de l’unité ${unit}` : `Unit ${unit} exam`);
    const coursePath = `/courses/${level.toLowerCase()}`;
    const examPath = `${coursePath}/exams/${unit}`;

    useEffect(() => {
        const controller = new AbortController();
        fetch(`${import.meta.env.VITE_API_BASE}/api/learning/${language}/exams/${encodeURIComponent(level)}/${encodeURIComponent(unit)}`, { signal: controller.signal })
            .then(response => { if (!response.ok) throw new Error('Exam unavailable'); return response.json(); })
            .then((data: ExamData) => {
                if (controller.signal.aborted) return;
                setExam(data);
                const path = examProgressPath(examPath, data.progressVersion);
                if (data.questions.length && getContentStatus(path) !== 'complete') {
                    setContentStatus(path, 'visited');
                }
            })
            .catch(() => { if (!controller.signal.aborted) setError(true); });
        return () => controller.abort();
    }, [language, level, unit, examPath, retryLoad]);

    useEffect(() => { if (result) resultHeading.current?.focus(); }, [result]);

    const back = <button type="button" onClick={() => navigate(coursePath)}>
        {french ? 'Retour au cours' : 'Back to course'}
    </button>;
    if (error) return <main className="page unit-exam"><h1>{title}</h1><p role="alert">
        {french ? 'Impossible de charger cet examen.' : 'Could not load this exam.'}</p>
        <button type="button" onClick={() => { setError(false); setRetryLoad(value => value + 1); }}>
            {french ? 'Réessayer' : 'Retry'}</button> {back}</main>;
    if (!exam) return <main className="page unit-exam"><p role="status">{french ? 'Chargement…' : 'Loading…'}</p></main>;

    const firstQuestionByContext = new Map<string, string>();
    for (const question of exam.questions) {
        if (question.context && !firstQuestionByContext.has(question.context)) {
            firstQuestionByContext.set(question.context, question.id);
        }
    }

    const submit = () => {
        if (result) return;
        const scored = scoreExam(exam, answers);
        setResult(scored);
        if (scored.passed) {
            const path = examProgressPath(examPath, exam.progressVersion);
            recordQuizPass(path);
            setContentStatus(path, 'complete');
        }
    };

    return <main className="page unit-exam">
        <h1>{title}</h1>
        <p className="subtitle">{unitTitle}</p>
        {exam.isDemo && <p className="exam-notice">{french ?
            (isFinal ? 'Examen de démonstration : ces questions illustrent le format, sans couvrir tout le niveau.' :
                'Examen de démonstration : ces questions illustrent le format, sans couvrir toute l’unité.') :
            (isFinal ? 'Demo exam: these sample questions show the format and do not cover the whole level.' :
                'Demo exam: these sample questions show the format and do not cover the whole unit.')}</p>}
        {exam.productivePractice && <ProductivePractice {...exam.productivePractice} />}
        {!exam.questions.length ? <><p>{french ? 'Bientôt disponible.' : 'Coming soon.'}</p>{back}</> : result ? <>
            <h2 ref={resultHeading} tabIndex={-1}>{result.correct}/{exam.questions.length} · {Math.round(result.percent)}%</h2>
            <p role="status">{result.passed ?
                (french ? 'Examen réussi ! Il est marqué comme terminé.' : 'Passed! This exam is marked complete.') :
                (french ? `Il faut ${exam.passPercent}% pour réussir. Consultez les corrections, puis réessayez.` :
                    `You need ${exam.passPercent}% to pass. Review the corrections and try again.`)}</p>
            <ol className="exam-questions">
                {result.results.map(({ question, answer, correct }) => <li key={question.id} className={`exam-question exam-question--${correct ? 'correct' : 'wrong'}`}>
                    <QuestionContext context={question.context} french={french}
                        repeated={!!question.context && firstQuestionByContext.get(question.context) !== question.id} />
                    <h3>{question.prompt}</h3>
                    <p><strong>{correct ? 'Correct' : 'Incorrect'}</strong></p>
                    <p>{french ? 'Votre réponse : ' : 'Your answer: '}{answer || (french ? 'Aucune réponse' : 'No answer')}</p>
                    {!correct && <p>{french ? 'Réponse attendue : ' : 'Expected answer: '}{question.answers.join(' / ')}</p>}
                    <p>{question.explanation}</p>
                </li>)}
            </ol>
            <div className="exam-actions"><button type="button" onClick={() => { setAnswers({}); setResult(null); window.scrollTo(0, 0); }}>
                {french ? 'Recommencer' : 'Try again'}</button>{back}</div>
        </> : <form onSubmit={event => { event.preventDefault(); submit(); }}>
            <p>{french ? `Répondez à toutes les questions, puis envoyez vos réponses. Seuil : ${exam.passPercent}%.` :
                `Answer the questions, then submit your exam. Pass mark: ${exam.passPercent}%.`}</p>
            <ol className="exam-questions">
                {exam.questions.map(question => <li key={question.id} className="exam-question">
                    <QuestionContext context={question.context} french={french}
                        repeated={!!question.context && firstQuestionByContext.get(question.context) !== question.id} />
                    {question.options ? <fieldset><legend>{question.prompt}</legend>
                        {question.options.map(option => <label className="exam-option" key={option}>
                            <input type="radio" name={question.id} value={option} checked={answers[question.id] === option}
                                onChange={() => setAnswers(value => ({ ...value, [question.id]: option }))} />{option}
                        </label>)}
                    </fieldset> : <label htmlFor={`exam-${question.id}`}>{question.prompt}
                        <input id={`exam-${question.id}`} type="text" autoComplete="off" value={answers[question.id] ?? ''}
                            onChange={event => setAnswers(value => ({ ...value, [question.id]: event.target.value }))}
                            onKeyDown={event => { if (event.key === 'Enter') event.preventDefault(); }} />
                    </label>}
                </li>)}
            </ol>
            <div className="exam-actions"><button type="submit">{french ? 'Envoyer mes réponses' : 'Submit exam'}</button>{back}</div>
        </form>}
    </main>;
}
