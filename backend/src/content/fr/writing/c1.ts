import { practiceSourcesC1 } from '../reading/c1';
import type { WritingLesson } from '../../../types/writing';

const tasks: WritingLesson[] = [
  {
    "id": "c1-writing-u1",
    "targetLanguage": "fr",
    "level": "C1",
    "unit": 1,
    "title": "Writing: Editorial analysis of conflicting evidence",
    "prompt": "Write a 320–400-word analytical note about the reported closure of the media library. Compare the original claim with the documents cited in the reading. Use the radio account to explain how editing can affect interpretation, and propose a visible correction policy.",
    "suggestedWords": {
      "min": 320,
      "max": 400
    },
    "learningObjectives": [
      "Evaluate competing accounts, qualify claims, and separate evidence from inference.",
      "Organise a coherent line of reasoning and adapt register to intended audience.",
      "Make attribution and inferential limits explicit; revise syntax, cohesion, lexical precision and reference."
    ]
  },
  {
    "id": "c1-writing-u2",
    "targetLanguage": "fr",
    "level": "C1",
    "unit": 2,
    "title": "Writing: Institutional memorandum with reservations",
    "prompt": "Write a 330–420-word formal memorandum to a steering committee. Assess an administrative reform, identify who bears its costs, concede a credible counterargument and recommend two enforceable safeguards.",
    "suggestedWords": {
      "min": 330,
      "max": 420
    },
    "learningObjectives": [
      "Participate in institutional negotiations and interpret the consequences of policy language.",
      "Organise a coherent line of reasoning and adapt register to intended audience.",
      "Make attribution and inferential limits explicit; revise syntax, cohesion, lexical precision and reference."
    ]
  },
  {
    "id": "c1-writing-u3",
    "targetLanguage": "fr",
    "level": "C1",
    "unit": 3,
    "title": "Writing: Research briefing for a non-specialist audience",
    "prompt": "Write a 330–420-word briefing for the public. Compare the heat model and the accounts of a research finding in the sources. Explain what each can support, distinguish association from causation and propose safeguards for access to research data.",
    "suggestedWords": {
      "min": 330,
      "max": 420
    },
    "learningObjectives": [
      "Explain uncertainty, debate technical claims, and consider competing ethical constraints.",
      "Organise a coherent line of reasoning and adapt register to intended audience.",
      "Make attribution and inferential limits explicit; revise syntax, cohesion, lexical precision and reference."
    ]
  },
  {
    "id": "c1-writing-u4",
    "targetLanguage": "fr",
    "level": "C1",
    "unit": 4,
    "title": "Writing: Critical commentary on two cultural accounts",
    "prompt": "Write a 340–430-word commentary comparing the two museum labels in the sources. Identify whose voice is present, trace what the records establish and propose an exhibition text that acknowledges what is still uncertain.",
    "suggestedWords": {
      "min": 340,
      "max": 430
    },
    "learningObjectives": [
      "Interpret cultural representations, temporal perspectives, and contested collective memories.",
      "Organise a coherent line of reasoning and adapt register to intended audience.",
      "Make attribution and inferential limits explicit; revise syntax, cohesion, lexical precision and reference."
    ]
  },
  {
    "id": "c1-writing-u5",
    "targetLanguage": "fr",
    "level": "C1",
    "unit": 5,
    "title": "Writing: Policy position with distributive analysis",
    "prompt": "Write a 350–450-word position paper for a citizens’ consultation. Evaluate an environmental intervention, compare its uneven impacts, state a conditional recommendation and set measurable review criteria.",
    "suggestedWords": {
      "min": 350,
      "max": 450
    },
    "learningObjectives": [
      "Argue about public trade-offs, conditional policies, and uneven impacts.",
      "Organise a coherent line of reasoning and adapt register to intended audience.",
      "Make attribution and inferential limits explicit; revise syntax, cohesion, lexical precision and reference."
    ]
  },
  {
    "id": "c1-writing-u6",
    "targetLanguage": "fr",
    "level": "C1",
    "unit": 6,
    "title": "Writing: Mediation note on translation and participation",
    "prompt": "Write a 330–430-word note to a multilingual association explaining a disputed translation choice. Preserve pragmatic force, offer two alternatives and specify a fair process for validating the final wording.",
    "suggestedWords": {
      "min": 330,
      "max": 430
    },
    "learningObjectives": [
      "Reformulate across registers and cultural settings without erasing difference.",
      "Organise a coherent line of reasoning and adapt register to intended audience.",
      "Make attribution and inferential limits explicit; revise syntax, cohesion, lexical precision and reference."
    ]
  },
  {
    "id": "c1-writing-u7",
    "targetLanguage": "fr",
    "level": "C1",
    "unit": 7,
    "title": "Writing: Document synthesis plus reasoned essay",
    "prompt": "Use the three Unit 7 readings to address how institutions can consult meaningfully. Write a neutral synthesis of 200–240 words, then a separate 250–350-word argument that addresses a substantial objection and defends your conclusion.",
    "suggestedWords": {
      "min": 450,
      "max": 590
    },
    "learningObjectives": [
      "Build a critical synthesis, manage disagreement and defend a precise position.",
      "Organise a coherent line of reasoning and adapt register to intended audience.",
      "Make attribution and inferential limits explicit; revise syntax, cohesion, lexical precision and reference."
    ]
  }
];

export const frenchWritingLessonsC1: WritingLesson[] = tasks.map(task => ({ ...task, sources: practiceSourcesC1(task.unit) }));
