import { practiceSourcesC2 } from '../reading/c2';
import type { WritingLesson } from '../../../types/writing';

const tasks: WritingLesson[] = [
  {
    "id": "c2-writing-u1",
    "targetLanguage": "fr",
    "level": "C2",
    "unit": 1,
    "title": "Writing: Critical editorial responding to dissent",
    "prompt": "Write a 520–650-word editorial about the redevelopment of the hall described in the sources. Compare two positions, distinguish written commitments from allegations, and explain what would change your conclusion. Include an 80-word correction box within the total.",
    "suggestedWords": {
      "min": 520,
      "max": 650
    },
    "learningObjectives": [
      "Evaluate rhetorical overstatement and defend a proportionate position.",
      "Organise a demanding extended text for a specified audience, using accurate French and explicit source attribution.",
      "Preserve counterarguments, calibrate claims and revise lexical precision, syntax and macro-cohesion."
    ]
  },
  {
    "id": "c2-writing-u2",
    "targetLanguage": "fr",
    "level": "C2",
    "unit": 2,
    "title": "Writing: Translator’s note and mediated dialogue",
    "prompt": "Write a 500–650-word translator’s note about one disputed expression in the supplied readings. Propose two French renderings for different audiences, explain what each preserves or loses, and justify the one you would use in print.",
    "suggestedWords": {
      "min": 500,
      "max": 650
    },
    "learningObjectives": [
      "Mediate pragmatic force, voice and translation decisions.",
      "Organise a demanding extended text for a specified audience, using accurate French and explicit source attribution.",
      "Preserve counterarguments, calibrate claims and revise lexical precision, syntax and macro-cohesion."
    ]
  },
  {
    "id": "c2-writing-u3",
    "targetLanguage": "fr",
    "level": "C2",
    "unit": 3,
    "title": "Writing: Scientific methods review",
    "prompt": "Write a 550–700-word referee report on the claim that eliminating fees drove the rise in library visits. Compare at least two explanations, propose an auditable redesign and rewrite the headline so it reflects what the evidence can support.",
    "suggestedWords": {
      "min": 550,
      "max": 700
    },
    "learningObjectives": [
      "Manage evidence, inference and scientific uncertainty.",
      "Organise a demanding extended text for a specified audience, using accurate French and explicit source attribution.",
      "Preserve counterarguments, calibrate claims and revise lexical precision, syntax and macro-cohesion."
    ]
  },
  {
    "id": "c2-writing-u4",
    "targetLanguage": "fr",
    "level": "C2",
    "unit": 4,
    "title": "Writing: Literary review with archival ethics",
    "prompt": "Write a 520–680-word review of the archive-based play in the source materials. Analyse how the staging uses documents and silence, and identify one choice that could turn a conjecture into an apparent fact.",
    "suggestedWords": {
      "min": 520,
      "max": 680
    },
    "learningObjectives": [
      "Analyse literary form and responsible cultural representation.",
      "Organise a demanding extended text for a specified audience, using accurate French and explicit source attribution.",
      "Preserve counterarguments, calibrate claims and revise lexical precision, syntax and macro-cohesion."
    ]
  },
  {
    "id": "c2-writing-u5",
    "targetLanguage": "fr",
    "level": "C2",
    "unit": 5,
    "title": "Writing: Institutional memorandum with remedies",
    "prompt": "Write a 550–700-word memo to an ombudsperson about the suspension in the source materials. Separate interim action from a final sanction, identify who should give reasons and propose safeguards for the people affected.",
    "suggestedWords": {
      "min": 550,
      "max": 700
    },
    "learningObjectives": [
      "Build a defensible institutional argument with clear agency.",
      "Organise a demanding extended text for a specified audience, using accurate French and explicit source attribution.",
      "Preserve counterarguments, calibrate claims and revise lexical precision, syntax and macro-cohesion."
    ]
  },
  {
    "id": "c2-writing-u6",
    "targetLanguage": "fr",
    "level": "C2",
    "unit": 6,
    "title": "Writing: Policy briefing on uncertain models",
    "prompt": "Write a 550–700-word policy briefing based on the index, renovation and port readings. Explain where the measures are not comparable, describe who could be missed by an average, and specify what new evidence would trigger review.",
    "suggestedWords": {
      "min": 550,
      "max": 700
    },
    "learningObjectives": [
      "Synthesize scientific, social and ethical evidence.",
      "Organise a demanding extended text for a specified audience, using accurate French and explicit source attribution.",
      "Preserve counterarguments, calibrate claims and revise lexical precision, syntax and macro-cohesion."
    ]
  },
  {
    "id": "c2-writing-u7",
    "targetLanguage": "fr",
    "level": "C2",
    "unit": 7,
    "title": "Writing: DALF-oriented cross-source essay",
    "prompt": "Write a 650–850-word article using all three readings supplied. Assess how public institutions can represent a community fairly. Reconstruct the competing views, attribute claims, and defend a thesis that addresses the strongest objection.",
    "suggestedWords": {
      "min": 650,
      "max": 850
    },
    "learningObjectives": [
      "Produce extended C2 synthesis and argumentation.",
      "Organise a demanding extended text for a specified audience, using accurate French and explicit source attribution.",
      "Preserve counterarguments, calibrate claims and revise lexical precision, syntax and macro-cohesion."
    ]
  }
];

export const frenchWritingLessonsC2: WritingLesson[] = tasks.map(task => ({ ...task, sources: practiceSourcesC2(task.unit) }));
