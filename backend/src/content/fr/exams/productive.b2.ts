import type { ExamProductivePractice } from '../../../types/exams';

export const productivePracticeB2: Record<number | 'final', ExamProductivePractice> = {
  "1": {
    "speaking": {
      "prompt": "Act as a reviewer in a newsroom meeting. Use the media library case in this exam. Compare the original coverage with what the director confirmed, explain how to publish a correction and answer a colleague’s objection.",
      "target": "4–5 minutes",
      "partnerPrompt": "Argue that two accounts have already posted the screenshot. Ask what independent evidence would justify publication.",
      "criteria": [
        "Distinguish attested evidence, allegations and inferences; adapt register to an editorial meeting.",
        "Respond to objections with evidence and adapt to the partner."
      ]
    },
    "writing": {
      "prompt": "Write 220–260 French words for an editorial board: evaluate a disputed claim, show how you checked it, and publish a transparent correction without accusing an unverified source of bad faith.",
      "target": "220–260 words",
      "criteria": [
        "Task completion and supporting evidence",
        "Organisation and argument",
        "Language range and control",
        "Register appropriate to the audience"
      ]
    }
  },
  "2": {
    "speaking": {
      "prompt": "In a 6-minute meeting with a colleague, negotiate a fair schedule under staffing constraints; reformulate the other position, defend two priorities and record a compromise.",
      "target": "6 minutes",
      "partnerPrompt": "As a colleague, insist on predictable hours, then ask for criteria by which both of you could judge a trial.",
      "criteria": [
        "Use requests, concessions, subjunctive requirements and careful turn-taking.",
        "Respond to objections with evidence and adapt to the partner."
      ]
    },
    "writing": {
      "prompt": "Write a 220–270-word formal email to a manager proposing a revised work arrangement; justify two conditions, acknowledge likely objections and suggest objective evaluation criteria.",
      "target": "220–270 words",
      "criteria": [
        "Task completion and supporting evidence",
        "Organisation and argument",
        "Language range and control",
        "Register appropriate to the audience"
      ]
    }
  },
  "3": {
    "speaking": {
      "prompt": "Defend a proposed change to a neighbourhood square. Give a 4-minute argument and a 4-minute exchange about accessibility, imagined alternatives and risks.",
      "target": "4 minutes + 4 minutes of discussion",
      "partnerPrompt": "As a resident, request reliable access for deliveries. Ask the speaker to explain what would have happened if residents had been consulted sooner.",
      "criteria": [
        "Make present and past hypotheses; concede opposing evidence and respond fairly.",
        "Respond to objections with evidence and adapt to the partner."
      ]
    },
    "writing": {
      "prompt": "Write a 230–280-word reasoned letter about a proposed public-space redesign. Compare two options and include one realistic counterfactual, one concession and a feasible alternative.",
      "target": "230–280 words",
      "criteria": [
        "Task completion and supporting evidence",
        "Organisation and argument",
        "Language range and control",
        "Register appropriate to the audience"
      ]
    }
  },
  "4": {
    "speaking": {
      "prompt": "Present the municipal energy report in this exam to non-specialists. Explain the fall in the bill, compare two possible reasons and recommend a way to test one proposed improvement.",
      "target": "4–5 minutes",
      "partnerPrompt": "Ask whether the lower figure proves the measures worked. Request a better comparison and one achievable next step.",
      "criteria": [
        "Differentiate correlation and causation; nominalise selectively and make consequences explicit.",
        "Respond to objections with evidence and adapt to the partner."
      ]
    },
    "writing": {
      "prompt": "Write a 230–280-word summary of an energy-saving proposal with causes, expected impacts, limitations, and a clear recommendation to residents.",
      "target": "230–280 words",
      "criteria": [
        "Task completion and supporting evidence",
        "Organisation and argument",
        "Language range and control",
        "Register appropriate to the audience"
      ]
    }
  },
  "5": {
    "speaking": {
      "prompt": "As meeting facilitator, compare benefits and risks of an automated decision tool and ask two participants to clarify privacy concerns; propose safeguards.",
      "target": "5–6 minutes",
      "partnerPrompt": "Ask how someone could challenge an incorrect automated decision and what information is needed to do so.",
      "criteria": [
        "Describe data practices with precise pronouns and degrees of certainty.",
        "Respond to objections with evidence and adapt to the partner."
      ]
    },
    "writing": {
      "prompt": "Write a 230–280-word note assessing a digital service; present evidence and uncertainties, identify privacy protections, and make a balanced recommendation.",
      "target": "230–280 words",
      "criteria": [
        "Task completion and supporting evidence",
        "Organisation and argument",
        "Language range and control",
        "Register appropriate to the audience"
      ]
    }
  },
  "6": {
    "speaking": {
      "prompt": "Give a five-minute oral comparison of contrasting readings of a novel, exhibition or film, then defend your interpretation without dismissing the alternative.",
      "target": "5 minutes + questions",
      "partnerPrompt": "Disagree with the speaker’s interpretation. Ask them to identify a specific feature of the translation or exhibition that supports it.",
      "criteria": [
        "Use relative clauses and focus structures; distinguish historical fact from personal reading.",
        "Respond to objections with evidence and adapt to the partner."
      ]
    },
    "writing": {
      "prompt": "Write a 240–290-word critical review of a cultural work or exhibition; analyse stylistic choices, discuss two interpretations and support your own position.",
      "target": "240–290 words",
      "criteria": [
        "Task completion and supporting evidence",
        "Organisation and argument",
        "Language range and control",
        "Register appropriate to the audience"
      ]
    }
  },
  "7": {
    "speaking": {
      "prompt": "Prepare a six-minute argument about the charging-station proposal in this exam. Respond to counterarguments and seek agreement on one condition for the trial.",
      "target": "6 minutes + questions",
      "partnerPrompt": "Agree on the broad aim but oppose a permanent decision. Ask what evidence would justify ending the trial.",
      "criteria": [
        "Build thesis, reasons, concession and evidence-based conclusion.",
        "Respond to objections with evidence and adapt to the partner."
      ]
    },
    "writing": {
      "prompt": "Write a 250–300-word opinion letter on a policy decision. Structure your thesis, concrete arguments, counterargument, response, and final recommendation for a defined audience.",
      "target": "250–300 words",
      "criteria": [
        "Task completion and supporting evidence",
        "Organisation and argument",
        "Language range and control",
        "Register appropriate to the audience"
      ]
    }
  },
  "final": {
    "speaking": {
      "prompt": "Prepare and defend a 6–8-minute viewpoint on whether an institution should adopt an automated public service. Respond to counterarguments and formulate a conditional compromise.",
      "target": "6–8 minutes",
      "partnerPrompt": "As an institution representative, favour a trial on cost grounds. Ask how appeals would work and what could lead the institution to end the trial.",
      "criteria": [
        "Task completion (25%)",
        "Coherence and argument (25%)",
        "Language range and accuracy (25%)",
        "Interaction and register (25%)"
      ]
    },
    "writing": {
      "prompt": "Write a minimum 250-word formal argumentative letter about whether a city should publish the full evidence and objections behind a contested public decision; include a concession and justified recommendation.",
      "target": "At least 250 words",
      "criteria": [
        "Task completion and supporting evidence",
        "Organisation and argument",
        "Language range and control",
        "Register appropriate to the audience"
      ]
    }
  }
};
