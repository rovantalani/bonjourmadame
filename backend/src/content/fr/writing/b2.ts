import { practiceSourcesB2 } from '../reading/b2';
import type { WritingLesson } from '../../../types/writing';

const tasks: WritingLesson[] = [
  {
    "id": "b2-writing-u1",
    "targetLanguage": "fr",
    "level": "B2",
    "unit": 1,
    "title": "Writing: Editorial correction and source evaluation",
    "prompt": "Write 220–260 French words for an editorial board. Use the screenshot report as your case: distinguish what the newsroom could verify, explain how to correct the claim and propose how the correction should be published.",
    "suggestedWords": {
      "min": 220,
      "max": 260
    },
    "learningObjectives": [
      "Evaluate sources, report claims accurately, and distinguish reported facts from uncertain allegations.",
      "Organise a defensible position, articulate counterarguments and maintain coherent register.",
      "Revise cohesion, mood, tense, agreement, precision, source attribution and conclusion."
    ]
  },
  {
    "id": "b2-writing-u2",
    "targetLanguage": "fr",
    "level": "B2",
    "unit": 2,
    "title": "Writing: Professional proposal and negotiated conditions",
    "prompt": "Write a 220–270-word formal email to a manager proposing a revised work arrangement; justify two conditions, acknowledge likely objections and suggest objective evaluation criteria.",
    "suggestedWords": {
      "min": 220,
      "max": 270
    },
    "learningObjectives": [
      "Manage professional disagreement, justify requirements, and understand complex agreements.",
      "Organise a defensible position, articulate counterarguments and maintain coherent register.",
      "Revise cohesion, mood, tense, agreement, precision, source attribution and conclusion."
    ]
  },
  {
    "id": "b2-writing-u3",
    "targetLanguage": "fr",
    "level": "B2",
    "unit": 3,
    "title": "Writing: Letter to a local consultation",
    "prompt": "Write a 230–280-word reasoned letter about a proposed public-space redesign. Compare two options and include one realistic counterfactual, one concession and a feasible alternative.",
    "suggestedWords": {
      "min": 230,
      "max": 280
    },
    "learningObjectives": [
      "Debate urban planning, counterfactual options, and participation in public decisions.",
      "Organise a defensible position, articulate counterarguments and maintain coherent register.",
      "Revise cohesion, mood, tense, agreement, precision, source attribution and conclusion."
    ]
  },
  {
    "id": "b2-writing-u4",
    "targetLanguage": "fr",
    "level": "B2",
    "unit": 4,
    "title": "Writing: Public-facing report summary",
    "prompt": "Write a 230–280-word briefing for residents. Use the two-school figures to compare the changes, explain two factors that could affect the comparison, and recommend one measure and one way to evaluate it.",
    "suggestedWords": {
      "min": 230,
      "max": 280
    },
    "learningObjectives": [
      "Explain causes and consequences, interpret reports, and make responsible proposals.",
      "Organise a defensible position, articulate counterarguments and maintain coherent register.",
      "Revise cohesion, mood, tense, agreement, precision, source attribution and conclusion."
    ]
  },
  {
    "id": "b2-writing-u5",
    "targetLanguage": "fr",
    "level": "B2",
    "unit": 5,
    "title": "Writing: Ethical assessment note",
    "prompt": "Write a 230–280-word note assessing a digital service; present evidence and uncertainties, identify privacy protections, and make a balanced recommendation.",
    "suggestedWords": {
      "min": 230,
      "max": 280
    },
    "learningObjectives": [
      "Discuss evidence, data protections, consequences and alternatives with nuance.",
      "Organise a defensible position, articulate counterarguments and maintain coherent register.",
      "Revise cohesion, mood, tense, agreement, precision, source attribution and conclusion."
    ]
  },
  {
    "id": "b2-writing-u6",
    "targetLanguage": "fr",
    "level": "B2",
    "unit": 6,
    "title": "Writing: Cultural review with multiple viewpoints",
    "prompt": "Write a 240–290-word critical review of a cultural work or exhibition; analyse stylistic choices, discuss two interpretations and support your own position.",
    "suggestedWords": {
      "min": 240,
      "max": 290
    },
    "learningObjectives": [
      "Interpret cultural works, express identity and perspective, and evaluate differing interpretations.",
      "Organise a defensible position, articulate counterarguments and maintain coherent register.",
      "Revise cohesion, mood, tense, agreement, precision, source attribution and conclusion."
    ]
  },
  {
    "id": "b2-writing-u7",
    "targetLanguage": "fr",
    "level": "B2",
    "unit": 7,
    "title": "Writing: DELF-style opinion letter",
    "prompt": "Write a 250–300-word opinion letter on a policy decision. Structure your thesis, concrete arguments, counterargument, response, and final recommendation for a defined audience.",
    "suggestedWords": {
      "min": 250,
      "max": 300
    },
    "learningObjectives": [
      "Develop sustained arguments, respond to counterarguments and make fair decisions.",
      "Organise a defensible position, articulate counterarguments and maintain coherent register.",
      "Revise cohesion, mood, tense, agreement, precision, source attribution and conclusion."
    ]
  }
];

export const frenchWritingLessonsB2: WritingLesson[] = tasks.map(task => ({ ...task, sources: practiceSourcesB2(task.unit) }));
