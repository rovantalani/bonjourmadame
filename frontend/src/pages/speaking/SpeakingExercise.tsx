import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLearning } from '../../context/LearningContext';
import { useSpeech } from '../../hooks/useSpeech';
import { learningPath } from '../../utils/learningRoutes';
import { MicIcon } from '../../components/icons';
import type { SpeakingLesson } from './lessons';
import { useSpeakingLessons } from './useSpeakingLessons';
import { Recorder, type RecordingState } from './recorder';
import { LocalRecognition } from './localRecognition';
import { matchedWords } from './wordProgress';
import './Speaking.css';

function ListenIcon() {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m11 5-6 4H2v6h3l6 4zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14" /></svg>;
}

function PhrasePractice({ lesson, index, fr, onMove }: { lesson: SpeakingLesson; index: number; fr: boolean; onMove: (index: number) => void }) {
    const phrase = lesson.phrases[index];
    const locale = fr ? 'en-GB' : 'fr-FR';
    const [recording, setRecording] = useState<RecordingState>({ status: 'idle', seconds: 0 });
    const [recorder] = useState(() => new Recorder(setRecording));
    const [recognition] = useState(() => new LocalRecognition());
    const [transcript, setTranscript] = useState('');
    const [tracking, setTracking] = useState<boolean | null>(null);
    const player = useRef<HTMLAudioElement>(null);
    const mobileList = useRef<HTMLDetailsElement>(null);
    const speech = useSpeech();
    useEffect(() => {
        let active = true;
        void LocalRecognition.available(locale).then(available => { if (active) setTracking(available); });
        return () => { active = false; recorder.dispose(); recognition.stop(); };
    }, [locale, recorder, recognition]);
    useEffect(() => {
        if (recording.status !== 'recording') { recognition.stop(); return; }
        void recognition.start(locale, setTranscript, () => setTracking(false));
        return () => recognition.stop();
    }, [recording.status, recognition, locale]);
    const busy = recording.status === 'recording' || recording.status === 'requesting';
    const matched = matchedWords(phrase.text, transcript);
    const errors = {
        permission: fr ? 'Autorisez le microphone dans votre navigateur, puis réessayez.' : 'Allow microphone access in your browser, then try again.',
        missing: fr ? 'Branchez un microphone et réessayez.' : 'Connect a microphone and try again.',
        unsupported: fr ? 'Utilisez un navigateur compatible, sur HTTPS ou localhost.' : 'Use a supported browser on HTTPS or localhost.',
        empty: fr ? 'Enregistrement vide. Réessayez.' : 'Empty recording. Try again.',
        failed: fr ? 'Enregistrement interrompu. Réessayez.' : 'Recording interrupted. Try again.',
    };
    const selectPhrase = (next: number) => {
        mobileList.current?.removeAttribute('open');
        if (index !== next) onMove(next);
    };
    const phraseItems = () => <ol>{lesson.phrases.map((item, itemIndex) => <li key={item.text}>
        <button type="button" disabled={busy} aria-current={index === itemIndex ? 'step' : undefined} onClick={() => selectPhrase(itemIndex)} title={item.text}>
            <span className="speaking-item-number">{String(itemIndex + 1).padStart(2, '0')}</span><span className="speaking-item-text" lang={fr ? 'en' : 'fr'}>{item.text}</span>
        </button>
    </li>)}</ol>;
    return <div className="speaking-workspace">
        <nav className="speaking-items" aria-label={fr ? 'Phrases' : 'Phrases'}><p className="speaking-label">{lesson.phrases.length} PHRASES</p>{phraseItems()}</nav>
        <details ref={mobileList} className="speaking-mobile-items"><summary>{fr ? 'Phrases' : 'Phrases'} <span>{index + 1} / {lesson.phrases.length}</span></summary>{phraseItems()}</details>
        <section className="speaking-paper speaking-studio" aria-labelledby="speaking-phrase">
            <div className="speaking-studio-top"><span className="speaking-label">{fr ? `PHRASE ${index + 1} SUR ${lesson.phrases.length}` : `PHRASE ${index + 1} OF ${lesson.phrases.length}`}</span>
                <details className="speaking-help"><summary aria-label={fr ? 'À propos de cet exercice' : 'About this exercise'}>?</summary><div>
                    <p>{fr ? 'Écoutez le modèle, puis enregistrez la même phrase. Les mots reconnus deviennent roses lorsque la reconnaissance locale est disponible.' : 'Listen to the example, then record the same phrase. Recognized words turn pink when on-device recognition is available.'}</p>
                    <p>{fr ? 'Le rose indique les mots détectés, pas une note de prononciation. Les fleurs et le passage automatique seront disponibles avec l’évaluation.' : 'Pink marks detected words, not a pronunciation score. Flowers and automatic progression will be available with assessment.'}</p>
                    <p>{fr ? 'Votre enregistrement reste sur cet appareil et est effacé lorsque vous changez de phrase ou quittez la page.' : 'Your recording stays on this device and is cleared when you change phrases or leave the page.'}</p>
                </div></details>
            </div>
            <div className="speaking-example">
                <div className="speaking-sentence-row"><h2 id="speaking-phrase" lang={fr ? 'en' : 'fr'}>{phrase.text}</h2>
                    <button className="speaking-listen" disabled={busy || !speech.supported} aria-label={speech.speaking ? (fr ? 'Arrêter la lecture' : 'Stop listening') : (fr ? 'Écouter la phrase' : 'Listen to the phrase')} title={fr ? 'Écouter' : 'Listen'} aria-pressed={speech.speaking} onClick={() => {
                        player.current?.pause();
                        if (speech.speaking) speech.stop(); else speech.speak(phrase.text, locale);
                    }}><ListenIcon /></button>
                </div>
                <p className="speaking-translation">{phrase.translation}</p>
                {!speech.supported && <p className="speaking-muted">{fr ? 'Lecture vocale indisponible.' : 'Speech playback unavailable.'}</p>}
            </div>
            <div className="speaking-attempt">
                <span className="speaking-label">{fr ? 'À VOUS' : 'YOUR TURN'}</span>
                <p className="speaking-repeat" lang={fr ? 'en' : 'fr'} aria-label={phrase.text}>{phrase.text.split(/\s+/).map((word, wordIndex) => <span key={wordIndex} aria-hidden="true" className={matched[wordIndex] ? 'is-heard' : undefined}>{word}{' '}</span>)}</p>
                <div className="speaking-controls">
                    <button className={`speaking-button speaking-primary${busy ? ' is-recording' : ''}`} onClick={() => {
                        if (recording.status === 'recording') { recognition.stop(); recorder.stop(); }
                        else if (recording.status === 'requesting') recorder.reset();
                        else { speech.stop(); player.current?.pause(); setTranscript(''); void recorder.start(); }
                    }}><MicIcon size={17} aria-hidden="true" />{recording.status === 'recording' ? (fr ? 'Terminer' : 'Stop') : recording.status === 'requesting' ? (fr ? 'Annuler' : 'Cancel') : recording.url ? (fr ? 'Réessayer' : 'Try again') : (fr ? 'Enregistrer' : 'Record')}</button>
                    {recording.status === 'recording' && <span className="speaking-timer" role="timer" aria-label={fr ? 'Durée' : 'Recording duration'}>0:{String(recording.seconds).padStart(2, '0')}</span>}
                    {recording.status === 'requesting' && <span className="speaking-muted" role="status">{fr ? 'Autorisez le microphone…' : 'Allow microphone access…'}</span>}
                </div>
                {recording.url && <audio ref={player} controls src={recording.url} onPlay={speech.stop} aria-label={fr ? 'Votre enregistrement' : 'Your recording'} />}
                {recording.error && <p className="speaking-error" role="alert">{errors[recording.error]}</p>}
                {tracking === false && busy && <p className="speaking-muted" role="status">{fr ? 'Suivi des mots indisponible dans ce navigateur.' : 'Word highlighting is unavailable in this browser.'}</p>}
            </div>
            <footer className="speaking-studio-footer">{fr ? 'Entraînement libre · Évaluation à venir' : 'Free practice · Assessment coming soon'}</footer>
        </section>
    </div>;
}

function TaskPractice({ seconds, fr }: { seconds: number; fr: boolean }) {
    const [recording, setRecording] = useState<RecordingState>({ status: 'idle', seconds: 0 });
    const [recorder] = useState(() => new Recorder(setRecording, seconds));
    useEffect(() => () => recorder.dispose(), [recorder]);
    const busy = recording.status === 'recording' || recording.status === 'requesting';
    return <section className="speaking-paper speaking-task-practice">
        <h2>{fr ? 'À vous de parler' : 'Your turn to speak'}</h2>
        <p>{fr ? 'Répondez librement à la consigne ci-dessus, puis réécoutez-vous.' : 'Respond to the prompt above, then play back your recording.'} {fr ? 'Durée maximale' : 'Time limit'}: {Math.floor(seconds / 60)} minutes.</p>
        <p>{fr ? 'Votre enregistrement reste sur cet appareil et est effacé lorsque vous quittez l’exercice ou changez de mode. Aucune note automatique n’est attribuée.' : 'Your recording stays on this device and is cleared when you leave the exercise or switch modes. Recordings are ungraded.'}</p>
        <button className="speaking-button" onClick={() => {
            if (recording.status === 'recording') recorder.stop();
            else if (recording.status === 'requesting') recorder.reset();
            else { window.speechSynthesis?.cancel(); void recorder.start(); }
        }}>{recording.status === 'recording' ? (fr ? 'Terminer' : 'Stop recording') : recording.status === 'requesting' ? (fr ? 'Annuler' : 'Cancel') : recording.url ? (fr ? 'Réessayer la tâche' : 'Record again') : (fr ? 'Enregistrer ma réponse' : 'Record my response')}</button>
        {busy && <span role="status">{recording.status === 'requesting' ? (fr ? 'Autorisez le microphone…' : 'Allow microphone access…') : `${Math.floor(recording.seconds / 60)}:${String(recording.seconds % 60).padStart(2, '0')}`}</span>}
        {recording.url && <audio controls src={recording.url} aria-label={fr ? 'Votre réponse complète' : 'Your recorded response'} />}
        {recording.error && <p role="alert">{{
            permission: fr ? 'Autorisez le microphone, puis réessayez.' : 'Allow microphone access, then try again.',
            missing: fr ? 'Branchez un microphone et réessayez.' : 'Connect a microphone and try again.',
            unsupported: fr ? 'Enregistrement indisponible dans ce navigateur.' : 'Recording is unavailable in this browser.',
            empty: fr ? 'Enregistrement vide. Réessayez.' : 'Empty recording. Try again.',
            failed: fr ? 'Enregistrement impossible. Vérifiez votre microphone et réessayez.' : 'Check your microphone, then try recording again.',
        }[recording.error]}</p>}
    </section>;
}

function SpeakingPractice({ lesson, index, fr, onMove }: { lesson: SpeakingLesson; index: number; fr: boolean; onMove: (index: number) => void }) {
    const [task, setTask] = useState(!!lesson.taskRecordingSeconds);
    return <>
        {lesson.taskRecordingSeconds && <div className="speaking-controls speaking-mode-controls">
            <button className="speaking-button" aria-pressed={!task} onClick={() => setTask(false)}>{fr ? 'Phrases modèles' : 'Model phrases'}</button>
            <button className="speaking-button" aria-pressed={task} onClick={() => setTask(true)}>{fr ? 'Réponse libre' : 'Free response'}</button>
        </div>}
        {task && lesson.taskRecordingSeconds ? <TaskPractice seconds={lesson.taskRecordingSeconds} fr={fr} /> : <PhrasePractice key={index} lesson={lesson} index={index} fr={fr} onMove={onMove} />}
    </>;
}

function ListeningPractice({ lesson, language }: { lesson: SpeakingLesson; language: 'fr' | 'en' }) {
    const speech = useSpeech();
    const frenchUI = language === 'en';
    const locale = language === 'fr' ? 'fr-FR' : 'en-GB';
    const [rate, setRate] = useState(['C1', 'C2'].includes(lesson.level) ? 1 : 0.8);
    return <section className="speaking-paper speaking-task-practice">
        <p style={{ whiteSpace: 'pre-line' }}>{lesson.description}</p>
        <button className="speaking-button" disabled={!speech.supported} onClick={() => {
            if (speech.speaking) speech.stop(); else speech.speak(lesson.phrases[0].text, locale, rate);
        }}>{speech.speaking ? (frenchUI ? 'Arrêter' : 'Stop') : (frenchUI ? 'Écouter le dialogue' : 'Play audio')}</button>
        {!speech.supported && <p role="status">{frenchUI ? 'Lecture vocale indisponible dans ce navigateur. Vous pouvez lire le script ci-dessous.' : 'Speech playback is unavailable in this browser. You can read the script below.'}</p>}
        <label>{frenchUI ? 'Vitesse de lecture' : 'Playback speed'} <select value={rate} onChange={event => { speech.stop(); setRate(Number(event.target.value)); }}>
            <option value={1}>{frenchUI ? 'Normale' : 'Normal'}</option><option value={0.8}>{frenchUI ? 'Ralentie' : 'Slow'}</option>
        </select></label>
        <p>{frenchUI ? 'Écoutez, répondez à voix haute ou sur papier, puis vérifiez vos réponses.' : 'Listen, answer aloud or on paper, then check your answer.'}</p>
        <ol>{lesson.listeningQuestions?.map(question => <li key={question.prompt}>
            <p>{question.prompt}</p>
            {question.options && <ul>{question.options.map(option => <li key={option}>{option}</li>)}</ul>}
            <details><summary>{frenchUI ? 'Voir la réponse' : 'Show answer'}</summary><p>{question.answers.join(' / ')}</p>{question.explanation && <p>{question.explanation}</p>}</details>
        </li>)}</ol>
        <details><summary>{frenchUI ? 'Lire le script' : 'Read the script'}</summary><p lang={language}>{lesson.phrases[0].text}</p></details>
        {lesson.pronunciationPractice && <details><summary>Prononciation et accent contrastif</summary>
            <p>Les majuscules signalent les mots à mettre en relief. Écoutez, puis répétez en variant l’accent de phrase.</p>
            <ul>{lesson.pronunciationPractice.map(text => <li key={text}><p lang="en">{text}</p>
                <button className="speaking-button" disabled={!speech.supported} onClick={() => speech.speak(text.toLowerCase(), 'en-GB', rate)}>Écouter le modèle</button>
            </li>)}</ul>
        </details>}
    </section>;
}

export default function SpeakingExercise() {
    const { level, exerciseId } = useParams();
    const { language } = useLearning();
    const fr = language === 'en';
    const [index, setIndex] = useState(0);
    const { lessons, loading, failed, reload } = useSpeakingLessons(language);
    const lesson = lessons.find(item => item.id === exerciseId && item.level.toLowerCase() === level);
    return <main className="speaking-page">
        <Link className="speaking-back" to={learningPath(language, `/courses/${level}/speaking`)}>← {fr ? 'Tous les exercices' : 'All speaking exercises'}</Link>
        {loading ? <p role="status">{fr ? 'Chargement…' : 'Loading…'}</p> : failed ? <p role="alert">{fr ? 'Impossible de charger cet exercice.' : 'Could not load this exercise.'} <button className="speaking-button" onClick={reload}>{fr ? 'Réessayer' : 'Retry'}</button></p> : lesson ? <><header className="speaking-header"><span className="speaking-label">{lesson.level} / {lesson.listeningQuestions ? (fr ? 'COMPRÉHENSION ORALE' : 'LISTENING') : (fr ? 'EXPRESSION ORALE' : 'SPEAKING')}</span><h1>{lesson.title}</h1></header><p style={{ whiteSpace: 'pre-line' }}>{!lesson.listeningQuestions && lesson.description}</p>{lesson.sources && <section className="speaking-paper speaking-task-practice speaking-sources"><h2>{fr ? 'Documents de référence' : 'Reference material'}</h2>{lesson.sources.map(source => <details key={source.title}><summary>{source.title}</summary><p lang={language} style={{ whiteSpace: 'pre-line' }}>{source.text}</p></details>)}</section>}{lesson.listeningQuestions ? <ListeningPractice key={`${language}-${lesson.id}`} lesson={lesson} language={language} /> : <SpeakingPractice key={`${language}-${lesson.id}`} lesson={lesson} index={index} fr={fr} onMove={setIndex} />}</> : <h1>{fr ? 'Exercice introuvable' : 'Exercise not found'}</h1>}
    </main>;
}
