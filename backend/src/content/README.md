# Course content files

French and English content live in `fr/` and `en/`. Within each language, `courses/`, `grammar/`, `phrases/`, `reading/`, `verbs/`, and `vocabulary/` have one file per CEFR level (`a1.ts` through `c2.ts`). Teachers normally edit only the level file for their content type. The `index.ts` files combine those files for the API.

Every module still has its own `level` and `unit`. The file location and the module's level must agree. Course files hold the ordered steps for each level; a unit change should be reflected there too.

Vocabulary modules keep their label, placement, and words in the same object. Some reading passages also have word lists that are not standalone vocabulary modules. Those lists are in `readingWordsA1`, `readingWordsA2`, and so on, in the matching vocabulary level file.

## Unit and level exams

Course files list both lesson steps and exam steps in their intended order. Each
lesson unit ends with its unit exam. Each level ends with a separate `FINAL EXAM`
unit containing its level exam. Exams have the same `module: 'exams'` and
`type: 'exams'`; the final exam uses the stable path `/exams/final`.

Teachers write questions in `fr/exams/a1.ts` or `en/exams/a1.ts` (and separate level
files as needed), then export their arrays through `exams/index.ts`. Each exam
belongs to one `level` and a numeric `unit`. Level exams use `unit: 'final'`, with
separate files such as `fr/exams/final.a1.ts`; their questions may reference any
lesson unit in that level.

The corresponding course step sets `available` and `isDemo`. When questions are
ready, set `available: true` and keep `isDemo` consistent with the question file.
Unavailable exams show “Coming soon” and do not count towards progress. When adding
lessons to a course, place them before that unit's exam. Exam questions are authored
by teachers, not generated from lessons.

Set `passPercent` (currently 80), `isDemo`, and `questions`. Each question needs a
unique `id`, a `sourceStepId` from that same unit (or any lesson unit in the same
level for final exams), a `prompt`, accepted `answers`,
and an `explanation`. Add `context` for reading excerpts, or `options` for multiple
choice. With options, accepted answers must be exact option strings. Written
answers use the same spelling, punctuation and accent tolerance as lesson quizzes.

The included demos illustrate different lesson types and are labelled in the app;
they are not complete assessments of those units or levels. Set `isDemo: false` after writing
a full exam. Exams show scores and corrections after submission. Passing records
completion in the learner's current local progress; a retry starts a fresh attempt.
Answers are delivered to the browser, like existing lesson quizzes. These are
practice exams, not secure certification tests.

## French A1 replacement

The `french_a1_complete_redownload.zip` package replaces the seven-unit French A1
course. The roadmap has 123 steps, including 28 readings paired with vocabulary
quizzes, 19 standalone vocabulary quizzes, 22 grammar lessons, 11 verbs, seven
phrase lessons and eight exams. The unit exams contain 112 questions and the
final contains 49. The first lesson incorporates the supplied alphabet, sound
and number guides.

The speaking overview includes seven free-response recording tasks and 21
listening exercises using French browser speech synthesis, with transcripts and
self-check answers. Seven writing activities are available in the writing
overview. Conjugation quizzes focus on the present at A1, and unit seven
introduces the passé composé through a dedicated grammar lesson.

Integration gives reading questions enough context to identify speakers and
interpret signs, resolves ambiguous exam prompts and accepts valid alternative
translations. It also corrects the grammar examples for elision, the sound of
`cet`, and `téléphoner à`. New module IDs identify replaced lessons. The new
exams use versioned progress on the existing exam URLs so demo passes remain
stored without counting as passes on the replacement exams.

## French A2 replacement

The `French_A2_Complete_Course.zip` package replaces the earlier French A2
curriculum. Its 120 roadmap steps cover seven teaching units and a final exam:
28 readings paired with vocabulary quizzes, 18 standalone vocabulary quizzes,
21 grammar lessons, 10 verbs, seven phrase lessons and eight exams. The unit
exams contain 119 questions and the final contains 56.

The speaking overview includes seven recording tasks and 21 listening exercises
with French browser speech synthesis, transcripts and self-check answers. Seven
writing activities are available in the writing overview. The housing and service
tasks include reference materials. Each A2 exam also has optional speaking and
writing tasks with criteria and instructions for a practice partner or teacher.
Those tasks are scored manually outside the app's quiz score.

Integration corrects reflexive elision for `se sentir`, clarifies vocabulary
senses and replaces ambiguous exam prompts. The final exam uses fresh contexts
for skills assessed in the unit exams. The A2 vocabulary quizzes introduce 248
entries with no exact normalized matches within A2 or against the rebuilt A1.
Replaced lessons use new content IDs. Exam URLs stay stable, with the new exams
tracked separately from previous passes.

## French B1 rebuild

The `French_B1_Complete_Course.zip` package replaces the earlier B1 curriculum.
Its 119 roadmap steps include 28 readings paired with vocabulary quizzes,
18 standalone vocabulary quizzes, 21 grammar lessons, nine verb lessons with
usage notes, seven phrase lessons and eight exams. The unit exams contain 126
questions and the final contains 42.

The speaking overview includes seven recording tasks and 21 listening exercises
with French browser speech synthesis, transcripts and script-specific self-check
answers. The writing overview contains seven activities with word ranges matched
to their instructions. Where an activity refers to a notice, application or
debate, it includes the relevant source text. Each B1 exam also offers optional
speaking and writing practice for use with a teacher or partner, separately
from the quiz score.

Integration gives grammar examples lesson-specific explanations, clarifies
answer keys and accepts valid alternatives for open connectors. The 241 B1
vocabulary entries have distinct normalized quiz keys within B1 and against
the rebuilt A1 and A2. Existing exam URLs use versioned progress for new passes.

## French B2 rebuild

The `French_B2_Complete_Course.zip` package replaces the earlier B2 curriculum.
Its 119 roadmap steps cover seven teaching units and a final exam, including
28 readings paired with vocabulary quizzes, 18 standalone vocabulary quizzes,
21 grammar lessons, nine verb lessons with usage notes, seven phrase lessons
and eight exams. The unit exams contain 126 questions and the final contains 42.
The 248 vocabulary quiz entries have distinct normalized keys within B2 and
against the rebuilt A1–B1 courses.

The archive’s 21 listening briefs now have French scripts, comprehension questions
and model answers, using browser speech synthesis. The course includes seven
speaking and seven writing activities with source material, including fictional
energy-use figures for one unit. Each exam also offers optional speaking and
writing practice for a teacher or partner, separately from the quiz score.

Integration corrects grammar prompts, improves ambiguous answer keys and replaces
short-answer comprehension prompts with evidence-based choices so paraphrases
can be assessed fairly. Repeated exam passages are expanded on first use and
available on demand beside later questions. Existing exam URLs use versioned
progress for new passes.

## French C1 rebuild

The `French_C1_Complete_Course.zip` package replaces the earlier C1 curriculum.
Its 119 roadmap steps include 28 paired readings and vocabulary quizzes,
18 standalone vocabulary quizzes, 21 grammar lessons, nine verbs with usage
notes, seven phrase lessons and eight exams. The seven unit exams contain 126
questions and the final contains 49. The 248 C1 vocabulary entries have distinct
normalized keys within C1 and against rebuilt A1–B2.

The speaking overview includes seven recording tasks and 21 listening exercises.
The listening activities use the supplied scripts, script-specific comprehension
questions and French browser speech synthesis. Seven writing activities include
reference texts and matching word-count guidance. The exams offer optional
partner-led speaking and writing practice, with three independent French source
documents for the final synthesis.

Integration clarifies grammar and replaces free-response comprehension items
with evidence-based choices. Literary tenses stay visible as reference on C1
verb tables. Stable exam URLs use versioned progress for new passes.

## French C2 rebuild

The `French_C2_Complete_Course.zip` package replaces the earlier C2 curriculum.
Its 119 roadmap steps cover seven teaching units and a final exam. C2 includes
28 readings, 46 vocabulary modules, 21 grammar lessons, nine verbs with usage
notes and seven phrase lessons. Its 248 vocabulary targets have distinct
normalized keys within C2 and against A1–C1.

Seven speaking and seven writing activities apply the unit material. The
21 supplied listening scripts have two comprehension checks each and use the
browser’s French speech synthesis. The seven unit exams and the final contain
175 scored questions in total, with evidence-based comprehension choices and
short grammar fills. The final offers optional partner-led oral practice with
four playable excerpts and an article task with four written source documents.
Exam progress is versioned under the existing URLs.

## Original French B1–C2 replacement

The supplied `French_B1_to_C2_Complete` content replaces the four advanced French
levels. Each level has seven teaching units plus its final exam (114 steps),
28 short readings, 42 vocabulary modules, 19 grammar lessons, seven phrase
categories, ten verb tables, seven writing activities and seven speaking activities.
There are 122 practice exam questions per level. Readings immediately precede
their corresponding vocabulary modules; every unit ends with its exam.

Imported content IDs are level-prefixed to avoid collisions and reuse of earlier
quiz completions. Stored progress is retained; replaced modules start fresh and
old bookmarks may stop resolving. French A1/A2 and English content are preserved.
Writing and speaking remain accessible through their overview pages rather than
roadmap steps. Speaking pronunciation assessment remains unavailable.

Integration fixes the cedillas in `nuancer`, clarifies expression-recall questions,
and supplies meaning cues from lesson examples. Reading-comprehension exam items
use multiple choice with interpretations from the unit's four texts, avoiding
exact-match grading of open paraphrases. The same source texts are available in
collapsible writing-task references and included in the evaluator's trusted
lesson data. Two writing tasks were reframed to analyze the supplied materials
rather than unavailable headline/translation pairs. C1/C2 submissions allow up to
12,000 characters; all other levels retain the 6,000-character limit.

These are short guided practice texts and activities. Their level labels and
advanced topics do not establish full CEFR coverage or official DELF/DALF
assessment equivalence. Linguistic review checked conjugation patterns and
sampled examples, prompts and answer keys; independent teacher review is still
useful for difficulty calibration and alternative interpretations.

## English A1 replacement

English A1 integrates the supplied `english_a1_REBUILT_v3_VERIFIED` archive:
seven teaching units and a final exam, 28 paired readings/vocabulary quizzes,
43 vocabulary modules (413 entries), 20 supplied grammar lessons, seven complete
verb tables, seven phrase lessons, five writing tasks and five speaking tasks.
Unit exams contain 84 questions, with another 35 in the final exam.

The roadmap has 114 supported steps. An added alphabet/numbers lesson exposes
the supplied foundation supplement, and verb usage notes appear in grammar.
Writing and speaking use their existing overview pages, as with the French
courses. Seven listening sets are available in the speaking overview, with slow
browser speech playback, initially collapsed scripts and self-check answers.
Speech availability/voice depends on the browser; these are synthesized dialogues.
Speaking task instructions and criteria are now visible above phrase practice.
Directions and scene prompts include textual stimuli; the first writing task
includes its registration-form source.

Integration adapts filenames, typed schemas, exports and verb routes. Replaced
grammar/verb IDs are A1-prefixed to avoid collisions and stale completion;
new vocabulary/reading/phrase IDs come from the supplied archive. Existing stored
progress is retained, but replaced lessons start fresh and old bookmarks can stop
resolving. Exam routes and content IDs follow the app's stable conventions, with
new step IDs. The first exam question accepts both pen and notebook, and stative
verb placeholders are excluded from conjugation quizzes. Other levels and French
content are preserved. Writing feedback and speaking assessment retain their
existing service availability; this import does not enable a new provider.

## English A2 replacement

English A2 integrates `english_a2_COMPLETE_VERIFIED.zip` using the same flows as
English A1: seven teaching units and a final exam, 114 supported roadmap steps,
28 readings immediately followed by their vocabulary quizzes, 43 vocabulary
modules (317 entries), 21 grammar lessons, seven complete verb tables, seven
phrase lessons and 119 practice exam questions (84 unit and 35 final).

Five writing and five speaking tasks are available through their existing overview
pages. Seven listening sets reuse slower browser speech playback, collapsed scripts
and self-check questions. Verb usage notes are visible in grammar; housing tasks
include reference texts, and the health reply task includes a message to answer.
Speaking assessment and writing feedback keep their existing provider availability.

The import adapts typed task schemas, filenames, exports and exam conventions.
A2 verb IDs are prefixed to prevent cross-level collisions; roadmap verbs link to
conjugation learning pages rather than helper-only table endpoints. Shared helper
cards resolve to the complete imported A1 do/go tables and A2 come table. Existing
stored progress is retained, while replaced lessons use new identities and removed
bookmarks may stop resolving. The A2 vocabulary audit checks the actual integrated
A1/A2 quiz entries; 317 A2 entries are distinct from A1 after basic normalization.
A1 content, other English levels and French content are preserved. The supplied
ZIP remains unchanged.

## English B1 replacement and content review

The supplied `english_b1_COMPLETE_VERIFIED.zip` was reviewed before integration.
The review covered all 28 readings, 21 grammar lessons, vocabulary/phrase lists,
productive tasks, listening supplements and 119 assessment questions. Connected
narratives, familiar work/travel situations, reported information and reasoned
opinions broadly fit the Council of Europe's [B1 global descriptors](https://www.coe.int/en/web/common-european-framework-reference-languages/table-%201-cefr-3.3-common-reference-levels-global-scale).
The verdict was suitable for integration after targeted editorial/assessment
corrections, rather than an independently certified or learner-piloted syllabus.
Some readings contain incidental structures beyond the main teaching targets.

An independent data audit confirmed 43 vocabulary modules, 337 distinct B1 quiz
entries with no normalized overlap against the integrated A1/A2 quizzes, valid
lesson/exam references, reading-vocabulary adjacency and complete six-person verb
tables. Normalization checks entries rather than establishing global semantic or
inflectional uniqueness across every level. The archive's PASS label alone was
not used as the quality verdict.

The app receives seven teaching units plus a final exam and 114 roadmap steps,
seven verb tables, seven phrase lessons, five writing tasks, five speaking tasks
and seven listening sets. Writing/speaking use their existing overview pages.
Listening reuses browser speech synthesis, collapsed scripts and self-check
answers; recordings are not supplied by the archive. B1 speaking tasks offer
separate phrase-model and free-response modes. Free responses allow up to three
minutes, enabling the requested two-minute output; switching modes or leaving
releases recording resources. Recordings remain on the device and no automatic
speaking score is assigned. Existing shorter phrase limits remain unchanged.

Editorial corrections distinguish misinformation from intentional disinformation,
fix a college translation and might pronunciation guidance, reconcile writing
word counts with their instructions, and supply optional trusted example texts.
Grammar practice accepts taught alternative forms or specifies the intended verb
and tense. Unit reading comprehension and selected final inference questions use
multiple choice to avoid exact-match grading of valid paraphrases. Correct option
positions remain balanced. The website-editing question now describes overlapping
work without falsely stating both people edited the timetable; the exchange-plan
answer includes both reports and a presentation. Verb assessment prompts are
English sentences with explicit past-simple instructions. Past-participle usage
notes are visible alongside grammar.

The import adapts typed schemas, exports, filename conventions, exam identities
and real conjugation routes. B1 verb IDs are level-prefixed to avoid collisions.
Stored progress is retained; replaced lessons start fresh and removed bookmarks
may stop resolving. Source ZIP, A1/A2 content, other English levels and French
content are unchanged. Existing assessment-provider availability is preserved.

## English C1 replacement and content review

The byte-identical `english_c1_COMPLETE_VERIFIED.zip` and duplicate `(1).zip` were
reviewed before app changes. The review covered all 28 readings, 21 grammar
lessons, vocabulary/phrases, productive tasks, listening scripts and 119 exam
questions. Verdict: suitable guided C1 practice after targeted corrections.
The texts address implicit meaning, register, complex argument and qualified
claims in line with [CEFR C1 descriptors](https://www.coe.int/en/web/common-european-framework-reference-languages/table-%201-cefr-3.3-common-reference-levels-global-scale).
They are short advanced texts (243–287 words), largely institutional/academic;
this package alone does not establish a comprehensive C1 syllabus, long-text
reading stamina or certification equivalence. Some distractors remain easy.

Independent structural checks verified seven teaching units plus the final exam,
28 reading/quiz pairs, 43 vocabulary modules, 318 distinct new entries against
integrated A1/A2/B1, complete six-person paradigms and valid exam references.
No revised B2 package was supplied, so uniqueness across a completed B2 course
is not claimed. Basic normalization does not establish semantic uniqueness.

The app has 114 supported roadmap steps, 21 grammar lessons, seven verb/phrase
lessons, five writing tasks, five speaking tasks and seven listening sets.
Typed writing tasks include trusted reference texts, consistent 220–260-word
guidance, and an explicitly invented comparison dataset for synthesis. Speaking
uses the same reference documents and a six-minute local recording limit, so the
requested five-minute deliberation fits. Model-phrase practice keeps its short
limit. Listening retains all three multiple-choice questions per set and all
contrastive-pronunciation prompts; playback defaults to normal speed for C1 with
a slower option. Browser speech is synthetic and does not reproduce the overlap,
accents or nuanced prosody of a recorded multi-speaker discussion.

Corrections clarify lexical/tense cues in grammar, accept taught alternatives
(including who/that and British should-subjunctive forms), repair the memoir/novel
example and an English/French conditional mismatch, and make active/present verb
subjects explicit for undertake and offset. Final transformations accept valid
variants including bare despite and denied having altered. Exam option positions
are balanced without a fixed per-unit pattern. Usage supplements teach verb forms
and collocations rather than exposing backend field names to learners.

The import adapts exports, exam conventions, real conjugation routes and provisional
task schemas. C1 verbs have level-specific IDs to avoid collisions and stale
completion. Existing progress is retained; replaced lessons start fresh and old
bookmarks may stop resolving. Source archives, French content and other English
levels are unchanged. Existing assessment-provider availability is unchanged.

## English C2 replacement and content review

`english_c2_COMPLETE_VERIFIED.zip` was reviewed before app changes: all 28 readings,
21 grammar/usage lessons, vocabulary and phrases, productive-task sources,
listening scripts and 119 exam questions. Verdict: suitable guided C2 practice
after targeted corrections. Synthesis, implied meaning and precise reformulation
fit [CEFR C2 descriptors](https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-%20cefr-3.3-common-reference-levels-global-scale).
The readings are extended guided texts (originally 318–402 words), but themes
remain largely institutional, ethical and academic; short formative quizzes do not
establish comprehensive C2 proficiency or certification equivalence.

Independent checks confirmed seven teaching units plus the final exam, 124 supplied
steps (114 supported roadmap steps after placing writing/speaking in their existing
activity pages), 43 vocabulary modules and 318 distinct new entries against actual
integrated A1/A2/B1/C1 quizzes. This task does not import a revised B2 course, and
uniqueness across such a course remains unverified. Basic normalization does not
establish semantic uniqueness across the curriculum.

The import includes seven complete verb tables, seven phrase lessons, five writing
tasks, five speaking tasks and seven listening sets. Writing retains every supplied
source passage and its 240–280 or 280–320-word target. The recycling report brief
adds explicitly invented delivered/accepted quantities and a separate projection,
so the denominator and the 60% relative increase can actually be evaluated.
These figures are distinct from the reading's separate 30%-to-60% scenario.
The final speaking task supplies two invented studies plus testimony, with explicit
sampling and comparison limits. Reference documents and six-minute local recordings
support the speaking tasks. Listening defaults to normal speed, has a slower option,
retains self-check explanations, and includes contrastive-pronunciation practice.
Browser speech remains synthetic; spontaneous multi-speaker interaction and natural
prosody are not independently assessed.

Editorial corrections restore first-person voice in the translator, minority-opinion
and personal-letter texts. Reading-exam contexts use those corrected passages.
The apology question now compares the first and third versions rather than falsely
claiming the second assigns no responsibility. Lexical cues and accepted alternatives
avoid guessing/rejecting valid phrasing, and several French explanations/translations
are clarified. Verb usage supplements show forms/collocations rather than historical
backend field names. Exam answer positions stay balanced without a fixed unit pattern.

Typed schemas, exports, exam conventions and conjugation routes are adapted to the
app. C2 verb identities are level-specific. Stored progress is retained; replaced
content starts fresh and removed bookmarks may stop resolving. Source ZIP, other
course levels and French content are unchanged. No new assessment provider is enabled.
