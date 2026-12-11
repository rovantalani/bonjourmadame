import type { GrammarLesson } from '../../../types/lectures/grammar';

export const grammarB2: GrammarLesson[] = [
  {
    "level": "B2",
    "unit": 1,
    "id": "b2-g01",
    "title": "Reporting speech from a past viewpoint",
    "description": "B2 grammar: Reporting speech from a past viewpoint. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Sequence of tenses",
        "explanation": "When the reporting verb is in the past, a present statement commonly shifts to the imperfect in reported speech; a past action anterior to the reporting moment commonly shifts to the pluperfect. Keep the sequence anchored to the speaker’s original timeline, rather than automatically changing every tense.",
        "examples": [
          {
            "french": "« Je travaille ici. » → Elle a dit qu’elle travaillait ici.",
            "english": "“I work here.” → She said she worked here."
          },
          {
            "french": "« J’ai vérifié le document. » → Il a déclaré qu’il avait vérifié le document.",
            "english": "“I checked the document.” → He stated that he had checked it."
          }
        ]
      },
      {
        "title": "Changes in viewpoint",
        "explanation": "Time and place words may change if the reporting situation changes: aujourd’hui → ce jour-là; demain → le lendemain; ici → là. Pronouns and possessives must refer to the correct speaker.",
        "examples": [
          {
            "french": "« Je viens demain. » → Elle a annoncé qu’elle viendrait le lendemain.",
            "english": "“I am coming tomorrow.” → She announced that she would come the following day."
          },
          {
            "french": "Il a répondu qu’il conservait ses notes.",
            "english": "He replied that he was keeping his notes."
          }
        ]
      },
      {
        "title": "Avoid mechanical transformations",
        "explanation": "A general truth need not be shifted if it remains true; modern speech also sometimes retains the present when a statement is still current. Explain what time reference you mean.",
        "examples": [
          {
            "french": "Le témoin a expliqué que l’eau gèle à zéro degré.",
            "english": "The witness explained that water freezes at zero degrees."
          },
          {
            "french": "Le maire a affirmé que le chantier était terminé.",
            "english": "The mayor asserted that the work was finished."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "« Je termine le rapport. » → Elle a dit qu’elle ___ le rapport.",
        "answer": "terminait",
        "hint": "Reported present viewed from the past."
      },
      {
        "sentence": "« Nous avons reçu la note. » → Ils ont déclaré qu’ils ___ la note.",
        "answer": "avaient reçu",
        "hint": "Earlier past action → plus-que-parfait."
      },
      {
        "sentence": "« Je partirai demain. » → Il a indiqué qu’il ___ le lendemain.",
        "answer": "partirait",
        "hint": "Future in the past → conditional present."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 1,
    "id": "b2-g02",
    "title": "Passive voice and the agent of an action",
    "description": "B2 grammar: Passive voice and the agent of an action. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Construction and meaning",
        "explanation": "The passive uses être in the required tense plus a past participle that agrees with the passive subject. It puts the affected entity first, which is useful in journalistic and administrative reports.",
        "examples": [
          {
            "french": "Le service a relu le dossier. → Le dossier a été relu par le service.",
            "english": "The department reviewed the file. → The file was reviewed by the department."
          },
          {
            "french": "Les propositions seront examinées vendredi.",
            "english": "The proposals will be examined on Friday."
          }
        ]
      },
      {
        "title": "Agent and omission",
        "explanation": "Par commonly introduces the agent. The agent can be left out when it is unknown, unimportant or deliberately withheld. Not every French passive corresponds to an English passive.",
        "examples": [
          {
            "french": "La décision a été prise hier.",
            "english": "The decision was taken yesterday."
          },
          {
            "french": "Le texte est connu de tous.",
            "english": "The text is known to everyone."
          }
        ]
      },
      {
        "title": "Distinguish être + adjective",
        "explanation": "A passive with an event reading differs from a description of a state. Compare « La porte a été fermée à 18 h » with « La porte est fermée ». Context decides whether an action or result is being described.",
        "examples": [
          {
            "french": "La salle a été fermée à cause d’un incident.",
            "english": "The room was closed because of an incident."
          },
          {
            "french": "La salle est fermée aujourd’hui.",
            "english": "The room is closed today."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Transform: « Le conseil a adopté la mesure. » → La mesure ___ par le conseil.",
        "answer": "a été adoptée",
        "hint": "Passé composé passive; feminine singular agreement."
      },
      {
        "sentence": "Les demandes ___ demain. (examiner; future passive)",
        "answer": "seront examinées",
        "hint": "Future être and feminine plural participle."
      },
      {
        "sentence": "L’annonce ___ par la directrice hier. (faire; past passive)",
        "answer": "a été faite",
        "hint": "The participle faite agrees with annonce."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 1,
    "id": "b2-g03",
    "title": "Conditional for unconfirmed information",
    "description": "B2 grammar: Conditional for unconfirmed information. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Journalistic caution",
        "explanation": "The conditional can indicate an allegation not independently verified. It does not magically make reporting accurate: identify who says what and which evidence is missing.",
        "examples": [
          {
            "french": "Selon plusieurs témoins, un accord aurait été signé.",
            "english": "According to several witnesses, an agreement was reportedly signed."
          },
          {
            "french": "Une seconde réunion serait prévue lundi.",
            "english": "A second meeting is reportedly planned for Monday."
          }
        ]
      },
      {
        "title": "Separate hypothesis from allegation",
        "explanation": "The same conditional can express polite requests, future-in-the-past or hypothetical consequences. Context and source attribution determine its function.",
        "examples": [
          {
            "french": "Si le chiffre était exact, il changerait le débat.",
            "english": "If the figure were correct, it would change the debate."
          },
          {
            "french": "Pourriez-vous confirmer cette information ?",
            "english": "Could you confirm this information?"
          }
        ]
      },
      {
        "title": "Avoid false certainty",
        "explanation": "A reported conditional cannot replace evidence or an explicit explanation of uncertainty. Contrast assertion (le projet a été adopté) and unverified report (le projet aurait été adopté).",
        "examples": [
          {
            "french": "Le rapport aurait disparu, mais aucune preuve n’a été fournie.",
            "english": "The report is said to have disappeared, but no evidence has been provided."
          },
          {
            "french": "L’annonce a été confirmée par écrit.",
            "english": "The announcement has been confirmed in writing."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Selon un témoin, la réunion ___ annulée. (être; unconfirmed report)",
        "answer": "aurait été",
        "hint": "Conditional past for a reported event."
      },
      {
        "sentence": "D’après la presse, un accord ___ en préparation. (être; allegation)",
        "answer": "serait",
        "hint": "Conditional present indicates unverified claim."
      },
      {
        "sentence": "Si l’enquête était fiable, nous ___ ses conclusions. (accepter)",
        "answer": "accepterions",
        "hint": "This is a hypothetical consequence, not a journalistic allegation."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 2,
    "id": "b2-g04",
    "title": "Subjunctive after necessity and wishes",
    "description": "B2 grammar: Subjunctive after necessity and wishes. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning before form",
        "explanation": "Necessity, wishes and subjective evaluation often select the subjunctive in the subordinate clause introduced by que. The subjunctive presents the event as wanted or required rather than asserted as a fact.",
        "examples": [
          {
            "french": "Il faut que nous expliquions ce choix.",
            "english": "We must explain this choice."
          },
          {
            "french": "Je souhaite que vous répondiez rapidement.",
            "english": "I would like you to reply quickly."
          }
        ]
      },
      {
        "title": "Present subjunctive formation",
        "explanation": "Many verbs use the present ils stem with -e, -es, -e, -ions, -iez, -ent. Some use the present nous stem for nous and vous: ils prennent → qu’ils prennent, nous prenons → que nous prenions. Common verbs such as être and avoir have irregular forms.",
        "examples": [
          {
            "french": "Il est essentiel qu’elle soit présente.",
            "english": "It is essential that she be present."
          },
          {
            "french": "Nous voulons qu’ils aient le temps nécessaire.",
            "english": "We want them to have enough time."
          }
        ]
      },
      {
        "title": "Subject change and infinitive",
        "explanation": "When both clauses share the same subject, prefer an infinitive where idiomatic: « Je veux participer », not « Je veux que je participe ». The alternative with que is used when the subjects differ.",
        "examples": [
          {
            "french": "Je souhaite terminer ce dossier.",
            "english": "I wish to finish this file."
          },
          {
            "french": "Je souhaite que l’équipe termine ce dossier.",
            "english": "I want the team to finish this file."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Il faut que tu ___ disponible. (être)",
        "answer": "sois",
        "hint": "Irregular present subjunctive of être."
      },
      {
        "sentence": "Nous souhaitons qu’elles ___ les raisons. (comprendre)",
        "answer": "comprennent",
        "hint": "Present subjunctive with plural subject."
      },
      {
        "sentence": "La responsable exige que nous ___ l’échéance. (respecter)",
        "answer": "respections",
        "hint": "Nous subjunctive: -ions."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 2,
    "id": "b2-g05",
    "title": "Indicative or subjunctive after belief, doubt and certainty",
    "description": "B2 grammar: Indicative or subjunctive after belief, doubt and certainty. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Degree of commitment",
        "explanation": "Affirmative expressions of certainty and belief normally take the indicative; doubt, denial of certainty and some negative beliefs normally call for the subjunctive. The distinction reflects the speaker’s stance, not an objective truth scale.",
        "examples": [
          {
            "french": "Je pense que ce projet est utile.",
            "english": "I think this project is useful."
          },
          {
            "french": "Je doute que le projet soit prêt.",
            "english": "I doubt the project is ready."
          }
        ]
      },
      {
        "title": "Negatives and questions",
        "explanation": "Je ne pense pas que commonly takes the subjunctive; interrogatives allow nuance, but at B2 the subjunctive is a safe pattern when questioning the validity of a claim.",
        "examples": [
          {
            "french": "Je ne crois pas qu’il ait raison.",
            "english": "I do not think he is right."
          },
          {
            "french": "Pensez-vous que cela puisse fonctionner ?",
            "english": "Do you think that could work?"
          }
        ]
      },
      {
        "title": "Certain facts vs emotional reaction",
        "explanation": "« Je sais que » takes indicative even when the speaker is unhappy about the fact; « Je regrette que » takes subjunctive because it expresses an attitude.",
        "examples": [
          {
            "french": "Je sais qu’elle a refusé.",
            "english": "I know she refused."
          },
          {
            "french": "Je regrette qu’elle refuse.",
            "english": "I regret that she refuses."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Je suis certain qu’elle ___ cette règle. (connaître)",
        "answer": "connaît",
        "hint": "Certainty → indicative."
      },
      {
        "sentence": "Je ne pense pas qu’il ___ raison. (avoir)",
        "answer": "ait",
        "hint": "Negative belief → subjunctive."
      },
      {
        "sentence": "Nous doutons que les données ___ exactes. (être)",
        "answer": "soient",
        "hint": "Doubt → subjunctive."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 2,
    "id": "b2-g06",
    "title": "Compound relative pronouns and prepositions",
    "description": "B2 grammar: Compound relative pronouns and prepositions. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Agreement with antecedents",
        "explanation": "Lequel, laquelle, lesquels, lesquelles replace a previously identified noun after many prepositions. Choose gender and number from that antecedent.",
        "examples": [
          {
            "french": "Le document sur lequel je travaille est public.",
            "english": "The document I am working on is public."
          },
          {
            "french": "Les propositions parmi lesquelles nous choisissons sont variées.",
            "english": "The proposals from which we choose are varied."
          }
        ]
      },
      {
        "title": "Contractions with à and de",
        "explanation": "À + lequel gives auquel, à laquelle, auxquels, auxquelles. De + lequel gives duquel, de laquelle, desquels, desquelles. Relative dont is often preferable with simple de complements.",
        "examples": [
          {
            "french": "Le comité auquel nous écrivons est indépendant.",
            "english": "The committee to which we write is independent."
          },
          {
            "french": "Le mur à côté duquel se trouve l’entrée est ancien.",
            "english": "The wall next to which the entrance stands is old."
          }
        ]
      },
      {
        "title": "Distinguish human referents",
        "explanation": "After a preposition, human antecedents often allow qui: « la personne avec qui ». With things and formal written French, compound forms are common; do not insert lequel where the preposition is not required.",
        "examples": [
          {
            "french": "La collègue avec qui je travaille est disponible.",
            "english": "The colleague with whom I work is available."
          },
          {
            "french": "Le texte auquel il fait référence est accessible.",
            "english": "The text to which he refers is accessible."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Le comité ___ nous avons parlé examine le dossier. (à + lequel)",
        "answer": "auquel",
        "hint": "Masculine singular antecedent; à + lequel."
      },
      {
        "sentence": "La règle en vertu ___ la décision a été prise est ancienne. (use the compound relative form with de)",
        "answer": "de laquelle",
        "hint": "Prepositional expression en vertu de."
      },
      {
        "sentence": "Les partenaires avec ___ nous coopérons sont fiables. (lesquels)",
        "answer": "lesquels",
        "hint": "Masculine plural after avec."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 3,
    "id": "b2-g07",
    "title": "Hypothetical situations: si + imperfect, present conditional",
    "description": "B2 grammar: Hypothetical situations: si + imperfect, present conditional. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Form and interpretation",
        "explanation": "Si + imparfait states an unreal, doubtful or hypothetical present/future condition; the main clause takes the conditional present. Do not write a conditional immediately after conditional si.",
        "examples": [
          {
            "french": "Si nous avions plus de temps, nous consulterions davantage.",
            "english": "If we had more time, we would consult more widely."
          },
          {
            "french": "Si la mairie plantait des arbres, la rue serait plus fraîche.",
            "english": "If the council planted trees, the street would be cooler."
          }
        ]
      },
      {
        "title": "Contrast with real conditions",
        "explanation": "Si + present + present/future presents a genuine possibility. Si + imperfect + conditional marks greater distance from reality or certainty.",
        "examples": [
          {
            "french": "Si la salle est libre, nous nous réunirons demain.",
            "english": "If the room is available, we will meet tomorrow."
          },
          {
            "french": "Si la salle était libre, nous nous réunirions demain.",
            "english": "If the room were available, we would meet tomorrow."
          }
        ]
      },
      {
        "title": "Polite and strategic possibilities",
        "explanation": "Use this construction in proposals to avoid presenting one option as a certainty. Avoid equating conditional with indecision: it can make the implications of choices explicit.",
        "examples": [
          {
            "french": "Si l’on testait la mesure, on en verrait les limites.",
            "english": "If we tested the measure, we would see its limitations."
          },
          {
            "french": "Si vous changiez l’horaire, davantage de gens viendraient.",
            "english": "If you changed the time, more people would come."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Si la rue ___ fermée, les bus circuleraient ailleurs. (être)",
        "answer": "était",
        "hint": "After hypothetical si use imperfect."
      },
      {
        "sentence": "Si nous avions des données, nous ___ mieux. (décider)",
        "answer": "déciderions",
        "hint": "Conditional present in consequence."
      },
      {
        "sentence": "Si j’___ maire, je consulterais les habitants. (être)",
        "answer": "étais",
        "hint": "Si + imparfait."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 3,
    "id": "b2-g08",
    "title": "Past counterfactuals: si + pluperfect, past conditional",
    "description": "B2 grammar: Past counterfactuals: si + pluperfect, past conditional. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Irrealis in the past",
        "explanation": "Use si + plus-que-parfait to refer to a past condition that did not occur and the conditional past for its imagined consequence. The construction evaluates decisions in hindsight.",
        "examples": [
          {
            "french": "Si le train était parti plus tôt, nous serions arrivés à l’heure.",
            "english": "If the train had left earlier, we would have arrived on time."
          },
          {
            "french": "Si elle avait su, elle aurait répondu.",
            "english": "If she had known, she would have answered."
          }
        ]
      },
      {
        "title": "Auxiliary and agreement",
        "explanation": "The past conditional has avoir/être in the conditional present plus a past participle. With être, the participle normally agrees with the subject; pronominal verbs need additional agreement checks.",
        "examples": [
          {
            "french": "Ils seraient venus plus tôt.",
            "english": "They would have come earlier."
          },
          {
            "french": "Elle aurait proposé une autre solution.",
            "english": "She would have proposed another solution."
          }
        ]
      },
      {
        "title": "Distinguish blame from analysis",
        "explanation": "Counterfactuals are useful for reflecting on missed alternatives, but past outcomes cannot actually be verified. State assumptions instead of presenting the imagined consequence as fact.",
        "examples": [
          {
            "french": "Si la ligne avait été maintenue, certains trajets auraient été plus simples.",
            "english": "If the line had been kept, some trips would have been simpler."
          },
          {
            "french": "Sans cette aide, nous n’aurions pas terminé.",
            "english": "Without that help, we would not have finished."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Si le service avait fonctionné, les voyageurs ___. (attendre; negative, conditional past)",
        "answer": "n’auraient pas attendu",
        "hint": "Past hypothetical consequence in negative form."
      },
      {
        "sentence": "Si elle avait été informée, elle ___ plus tôt. (venir)",
        "answer": "serait venue",
        "hint": "Venir takes être and feminine agreement."
      },
      {
        "sentence": "Si nous ___ le dossier, nous aurions protesté. (lire; pluperfect)",
        "answer": "avions lu",
        "hint": "Avoir imperfect + lu."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 3,
    "id": "b2-g09",
    "title": "Concession: bien que, quoique and même si",
    "description": "B2 grammar: Concession: bien que, quoique and même si. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Different grammatical mood",
        "explanation": "Bien que and quoique normally take the subjunctive, introducing a fact or circumstance that does not prevent the main action. Même si takes the indicative, even when the condition is hypothetical.",
        "examples": [
          {
            "french": "Bien qu’il soit tard, la réunion continue.",
            "english": "Although it is late, the meeting continues."
          },
          {
            "french": "Même s’il pleut, la consultation aura lieu.",
            "english": "Even if it rains, the consultation will take place."
          }
        ]
      },
      {
        "title": "Avoiding overstatement",
        "explanation": "Although signals concession rather than contradiction: two facts can coexist. Distinguish malgré + noun from bien que + clause, and avoid using the indicative after bien que in formal writing.",
        "examples": [
          {
            "french": "Malgré le bruit, elle travaille.",
            "english": "Despite the noise, she is working."
          },
          {
            "french": "Bien que la salle soit petite, elle accueille de nombreux débats.",
            "english": "Although the room is small, it hosts many debates."
          }
        ]
      },
      {
        "title": "Register and nuance",
        "explanation": "Quoique is relatively formal; pourtant and néanmoins link independent clauses without requiring subjunctive. The choice affects the rhythm of an argument.",
        "examples": [
          {
            "french": "Le calendrier est serré; néanmoins, le projet reste possible.",
            "english": "The schedule is tight; nevertheless, the project remains possible."
          },
          {
            "french": "Quoique cette solution paraisse simple, elle coûterait cher.",
            "english": "Although this solution appears simple, it would be costly."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Bien qu’il ___ disponible, il refuse. (être)",
        "answer": "soit",
        "hint": "Bien que selects subjunctive."
      },
      {
        "sentence": "Même si elle ___ tard, nous l’attendrons. (arriver)",
        "answer": "arrive",
        "hint": "Même si normally takes indicative."
      },
      {
        "sentence": "Quoique les résultats ___ encourageants, restons prudents. (être)",
        "answer": "soient",
        "hint": "Concession with subjunctive."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 4,
    "id": "b2-g10",
    "title": "Expressing complex causes and consequences",
    "description": "B2 grammar: Expressing complex causes and consequences. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Reason and evidence",
        "explanation": "Puisque signals a reason treated as known; comme usually introduces a reason at the beginning; faute de + noun/infinitive points to absence or shortage. The connector does not itself prove causation.",
        "examples": [
          {
            "french": "Puisque les mesures ont changé, comparons les périodes.",
            "english": "Since the measurements changed, let us compare the periods."
          },
          {
            "french": "Faute de financement, les travaux ont été reportés.",
            "english": "For lack of funding, the works were postponed."
          }
        ]
      },
      {
        "title": "Consequences and degree",
        "explanation": "Si bien que and de sorte que (with indicative when giving an observed result) describe consequences; tellement… que expresses intensity producing a result.",
        "examples": [
          {
            "french": "Le délai a augmenté, si bien que plusieurs bénévoles sont partis.",
            "english": "The delay increased, so several volunteers left."
          },
          {
            "french": "Il faisait tellement froid que les capteurs ont cessé de fonctionner.",
            "english": "It was so cold that the sensors stopped working."
          }
        ]
      },
      {
        "title": "Purpose is not consequence",
        "explanation": "Contrast de sorte que + indicative (result) with de sorte que + subjunctive (intended purpose), where appropriate, and pour que + subjunctive for purpose.",
        "examples": [
          {
            "french": "Nous publions les chiffres pour que chacun puisse les vérifier.",
            "english": "We publish the figures so that everyone can verify them."
          },
          {
            "french": "Les chiffres ont été publiés, de sorte que le débat s’est ouvert.",
            "english": "The figures were published, with the result that debate opened."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___ les données étaient incomplètes, le rapport a été reporté. (as you already know, so give this as the shared reason)",
        "answer": "Puisque",
        "hint": "Use puisque to introduce an acknowledged reason."
      },
      {
        "sentence": "___ budget, les rénovations ont été retardées. (lack of)",
        "answer": "Faute de",
        "hint": "Preposition followed by noun."
      },
      {
        "sentence": "Le réseau a été interrompu, ___ les voyageurs ont attendu. (consequence)",
        "answer": "si bien que / de sorte que",
        "hint": "Consequence linker."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 4,
    "id": "b2-g11",
    "title": "Nominalisation in formal reports",
    "description": "B2 grammar: Nominalisation in formal reports. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Turning processes into noun groups",
        "explanation": "Formal reports often replace verb clauses with nominalisations to condense information: réduire → la réduction, collecter → la collecte, décider → la décision. This can improve density but conceal who acted.",
        "examples": [
          {
            "french": "Les habitants réduisent les déchets. → La réduction des déchets progresse.",
            "english": "Residents reduce waste. → Waste reduction is progressing."
          },
          {
            "french": "La mairie a décidé de fermer le site. → La décision de fermeture a été prise.",
            "english": "The council decided to close the site. → The decision to close the site was made."
          }
        ]
      },
      {
        "title": "Use precise complements",
        "explanation": "The noun often requires de, à or a prepositional phrase. Keep agents when needed; otherwise a formal sentence can avoid responsibility.",
        "examples": [
          {
            "french": "La mise en œuvre du projet dépend du budget.",
            "english": "Implementation of the project depends on the budget."
          },
          {
            "french": "L’évaluation des mesures par une équipe indépendante est prévue.",
            "english": "Independent-team evaluation of the measures is planned."
          }
        ]
      },
      {
        "title": "Balance clarity and density",
        "explanation": "Nominalisation is not always preferable. Too many abstract nouns make prose heavy; alternate with active verbs where accountability matters.",
        "examples": [
          {
            "french": "Le service a supprimé deux ateliers.",
            "english": "The department cancelled two workshops."
          },
          {
            "french": "La suppression de deux ateliers a suscité des critiques.",
            "english": "The cancellation of two workshops caused criticism."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Transform to noun: « Nous avons décidé. » → Notre ___ sera annoncée demain.",
        "answer": "décision",
        "hint": "Nominal form of décider."
      },
      {
        "sentence": "La ___ des ressources doit être transparente. (répartir)",
        "answer": "répartition",
        "hint": "Nominalisation of répartir."
      },
      {
        "sentence": "Le rapport annonce une ___ des dépenses. (réduire)",
        "answer": "réduction",
        "hint": "Nominalisation of réduire."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 4,
    "id": "b2-g12",
    "title": "Time clauses: avant que, après que, jusqu’à ce que",
    "description": "B2 grammar: Time clauses: avant que, après que, jusqu’à ce que. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Events not yet realised",
        "explanation": "Avant que and jusqu’à ce que take subjunctive because the subordinate event is envisaged relative to the main clause. A literary or formal ne may appear after avant que without making the sentence negative.",
        "examples": [
          {
            "french": "Appelez-nous avant que les travaux commencent.",
            "english": "Call us before the work starts."
          },
          {
            "french": "Attendons jusqu’à ce que la salle soit libre.",
            "english": "Let us wait until the room is free."
          }
        ]
      },
      {
        "title": "Events already realised",
        "explanation": "Après que takes the indicative in standard formal grammar, even though everyday speakers often use the subjunctive. For a completed past action, choose a tense that conveys anteriority clearly.",
        "examples": [
          {
            "french": "Après que le conseil a voté, la mairie a publié le résultat.",
            "english": "After the council voted, the town hall published the result."
          },
          {
            "french": "Après qu’il était parti, nous avons rangé la salle.",
            "english": "After he had left, we tidied the room."
          }
        ]
      },
      {
        "title": "Same subject",
        "explanation": "With the same subject, use avant de + infinitive and après avoir/être + past participle. Avoid needless repeated subordinate clauses.",
        "examples": [
          {
            "french": "Avant de signer, relisez la clause.",
            "english": "Before signing, reread the clause."
          },
          {
            "french": "Après avoir reçu le message, elle a répondu.",
            "english": "After receiving the message, she replied."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Prévenez-nous avant que les visiteurs ___. (arriver)",
        "answer": "arrivent",
        "hint": "Subjunctive after avant que."
      },
      {
        "sentence": "Après que le groupe ___ décidé, chacun a reçu un message. (avoir in the present indicative to form the passé composé)",
        "answer": "a",
        "hint": "Après que + indicative; a décidé."
      },
      {
        "sentence": "Attendons jusqu’à ce que le comité ___ prêt. (être)",
        "answer": "soit",
        "hint": "Jusqu’à ce que + subjunctive."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 5,
    "id": "b2-g13",
    "title": "Double object pronouns in real discourse",
    "description": "B2 grammar: Double object pronouns in real discourse. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Pronoun order",
        "explanation": "In ordinary affirmative and negative declarative clauses, the order before the conjugated verb is me/te/se/nous/vous → le/la/les → lui/leur → y → en. A direct-object pronoun comes before an indirect-object pronoun when both are in the third person.",
        "examples": [
          {
            "french": "Je donne les documents aux responsables. → Je les leur donne.",
            "english": "I give the documents to the managers. → I give them to them."
          },
          {
            "french": "Je ne les lui ai pas envoyés.",
            "english": "I did not send them to him/her."
          }
        ]
      },
      {
        "title": "Agreement with the preceding object",
        "explanation": "With avoir, the past participle usually agrees with a preceding direct object, not with lui/leur. The pronoun position can therefore change the written ending.",
        "examples": [
          {
            "french": "Les lettres ? Je les ai envoyées.",
            "english": "The letters? I sent them."
          },
          {
            "french": "Je leur ai écrit hier.",
            "english": "I wrote to them yesterday."
          }
        ]
      },
      {
        "title": "Affirmative imperative",
        "explanation": "The affirmative imperative uses a different order with hyphens; keep this advanced pattern separate from the pre-verbal order in ordinary sentences.",
        "examples": [
          {
            "french": "Donnez-le-lui.",
            "english": "Give it to him/her."
          },
          {
            "french": "Ne le lui donnez pas.",
            "english": "Do not give it to him/her."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "J’ai envoyé les dossiers aux agents. → Je ___ ai envoyés.",
        "answer": "les leur",
        "hint": "Pre-verbal direct then indirect object."
      },
      {
        "sentence": "Les lettres ? Je les ai ___. (signer)",
        "answer": "signées",
        "hint": "Agreement with preceding feminine plural direct object."
      },
      {
        "sentence": "Ce dossier ? Ne ___ envoyez pas. (le + lui)",
        "answer": "le lui",
        "hint": "The direct-object pronoun le precedes lui before the verb."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 5,
    "id": "b2-g14",
    "title": "Gerund, present participle and subordinate meaning",
    "description": "B2 grammar: Gerund, present participle and subordinate meaning. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "The French gerund",
        "explanation": "En + present participle normally expresses simultaneous action, means, or condition with the same implied subject as the main clause. It is not a general translation of every English -ing construction.",
        "examples": [
          {
            "french": "En comparant les chiffres, nous avons trouvé une erreur.",
            "english": "By comparing the figures, we found an error."
          },
          {
            "french": "Il écoute en prenant des notes.",
            "english": "He listens while taking notes."
          }
        ]
      },
      {
        "title": "Present participle without en",
        "explanation": "The present participle can modify a noun or compress a relative clause in formal prose; it normally remains invariable. The gerund is a separate adverbial construction.",
        "examples": [
          {
            "french": "Les personnes souhaitant participer doivent s’inscrire.",
            "english": "People wishing to participate must register."
          },
          {
            "french": "Une équipe travaillant sur ce sujet a publié un rapport.",
            "english": "A team working on the topic published a report."
          }
        ]
      },
      {
        "title": "Subject and stylistic limits",
        "explanation": "A dangling gerund is confusing when its implied subject differs from that of the main verb. Prefer a full subordinate clause if the participants are not identical.",
        "examples": [
          {
            "french": "En arrivant, j’ai trouvé la salle fermée.",
            "english": "On arriving, I found the room closed."
          },
          {
            "french": "Quand la réunion a commencé, la salle était pleine.",
            "english": "When the meeting began, the room was full."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___ les résultats, elle a changé d’avis. (comparer; gerund)",
        "answer": "En comparant",
        "hint": "En + present participle."
      },
      {
        "sentence": "Les habitants ___ la salle doivent se présenter. (utiliser; participle)",
        "answer": "utilisant",
        "hint": "Present participle without en modifies inhabitants."
      },
      {
        "sentence": "Il a progressé ___ chaque jour. (s’entraîner; gerund)",
        "answer": "en s’entraînant",
        "hint": "Reflexive gerund."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 5,
    "id": "b2-g15",
    "title": "Degree, evolving comparisons and qualified judgements",
    "description": "B2 grammar: Degree, evolving comparisons and qualified judgements. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Increasing or decreasing trends",
        "explanation": "Use de plus en plus / de moins en moins with adjectives and adverbs; with nouns, use de plus en plus de / de moins en moins de. Describe the comparison base rather than claiming an absolute judgement.",
        "examples": [
          {
            "french": "Les décisions sont de plus en plus complexes.",
            "english": "Decisions are becoming increasingly complex."
          },
          {
            "french": "Nous avons de moins en moins de temps.",
            "english": "We have less and less time."
          }
        ]
      },
      {
        "title": "Nuanced degree",
        "explanation": "Bien plus, légèrement moins, presque aussi and nettement davantage signal how large the difference is. Avoid using plus de with adjectives, which takes plus + adjective.",
        "examples": [
          {
            "french": "Cette méthode est légèrement moins coûteuse.",
            "english": "This method is slightly less expensive."
          },
          {
            "french": "Le second scénario est presque aussi risqué que le premier.",
            "english": "The second scenario is almost as risky as the first."
          }
        ]
      },
      {
        "title": "Objective vs subjective comparisons",
        "explanation": "Give an explicit criterion, especially in scientific or medical discussion: efficient at what, for whom and under which conditions? A comparison is not proof of overall superiority.",
        "examples": [
          {
            "french": "Le test B est plus précis pour cette population.",
            "english": "Test B is more accurate for this population."
          },
          {
            "french": "Une solution peut être moins chère, mais moins accessible.",
            "english": "A solution can be cheaper but less accessible."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Les attentes sont ___ élevées. (increasingly)",
        "answer": "de plus en plus",
        "hint": "De plus en plus + adjective."
      },
      {
        "sentence": "Nous avons ___ ressources. (decreasing number)",
        "answer": "de moins en moins de",
        "hint": "Before a plural noun."
      },
      {
        "sentence": "Cette option est presque ___ pertinente que l’autre. (as...as)",
        "answer": "aussi",
        "hint": "Aussi + adjective + que."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 6,
    "id": "b2-g16",
    "title": "Historical present and past narrative viewpoint",
    "description": "B2 grammar: Historical present and past narrative viewpoint. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Historical present",
        "explanation": "Writers sometimes narrate past events using the present to create immediacy. A dated opening makes the past time reference clear. This is a stylistic narrative strategy, not a new factual present.",
        "examples": [
          {
            "french": "En 1984, le cinéma ferme ses portes.",
            "english": "In 1984, the cinema closes its doors."
          },
          {
            "french": "Dix ans plus tard, la salle devient un entrepôt.",
            "english": "Ten years later, the hall becomes a warehouse."
          }
        ]
      },
      {
        "title": "Alternative past tenses",
        "explanation": "Passé composé describes bounded events in modern narrative; imparfait supplies background and habits; plus-que-parfait places an event before another past reference.",
        "examples": [
          {
            "french": "La salle était vide quand les bénévoles sont arrivés.",
            "english": "The hall was empty when the volunteers arrived."
          },
          {
            "french": "Un ancien technicien avait conservé la clé.",
            "english": "A former technician had kept the key."
          }
        ]
      },
      {
        "title": "Maintain a coherent viewpoint",
        "explanation": "Switching tense can be deliberate, but abrupt unmotivated changes create confusion. If using the historical present, keep the chronology explicit and explain any return to the narrator’s present.",
        "examples": [
          {
            "french": "Aujourd’hui, les habitants se souviennent de cette soirée.",
            "english": "Today, residents remember that evening."
          },
          {
            "french": "En 1992, un collectif reprend le bâtiment.",
            "english": "In 1992, a collective takes over the building."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Historical present: En 1968, la salle ___. (ouvrir)",
        "answer": "ouvre",
        "hint": "Narrative present anchored by a historical date."
      },
      {
        "sentence": "Background: Quand nous sommes arrivés, la rue ___ calme. (être)",
        "answer": "était",
        "hint": "Imperfect for background."
      },
      {
        "sentence": "Earlier event: Elle a retrouvé le document qu’il ___. (conserver; pluperfect)",
        "answer": "avait conservé",
        "hint": "Earlier completed event."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 6,
    "id": "b2-g17",
    "title": "Complex relatives: ce qui, ce que, ce dont",
    "description": "B2 grammar: Complex relatives: ce qui, ce que, ce dont. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "A whole idea as antecedent",
        "explanation": "Ce qui functions as subject, ce que as direct object, and ce dont with a verb or expression governed by de. These structures can refer to an unspecified thing or an entire preceding idea.",
        "examples": [
          {
            "french": "Ce qui m’étonne, c’est le silence.",
            "english": "What surprises me is the silence."
          },
          {
            "french": "Ce que nous demandons, c’est une explication.",
            "english": "What we are asking for is an explanation."
          }
        ]
      },
      {
        "title": "Do not confuse with qui/que/dont after a noun",
        "explanation": "After a specific antecedent, use qui, que, dont. For an unspecified idea, use ce qui, ce que, ce dont. Keep track of verb government, especially parler de and avoir besoin de.",
        "examples": [
          {
            "french": "Le point dont nous parlons est important.",
            "english": "The point we are talking about is important."
          },
          {
            "french": "Ce dont nous avons besoin, c’est de temps.",
            "english": "What we need is time."
          }
        ]
      },
      {
        "title": "In discourse and mediation",
        "explanation": "These relatives are helpful for identifying the issue before presenting an explanation, but avoid long chains where the reference becomes unclear.",
        "examples": [
          {
            "french": "Ce qui reste difficile, c’est de comparer les témoignages.",
            "english": "What remains difficult is comparing the testimonies."
          },
          {
            "french": "Ce que l’on ignore encore doit être signalé.",
            "english": "What is still unknown should be indicated."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___ importe, c’est la précision des sources. (subject)",
        "answer": "Ce qui",
        "hint": "Unspecified subject of importe."
      },
      {
        "sentence": "___ nous attendons, c’est une réponse claire. (direct object)",
        "answer": "Ce que",
        "hint": "Unspecified object of attendons."
      },
      {
        "sentence": "___ elle se souvient reste important. (se souvenir de)",
        "answer": "Ce dont",
        "hint": "De complement."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 6,
    "id": "b2-g18",
    "title": "Emphasis: c’est… qui, c’est… que and contrastive focus",
    "description": "B2 grammar: Emphasis: c’est… qui, c’est… que and contrastive focus. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Choose the correct focused relative",
        "explanation": "Use c’est/ce sont… qui when highlighting the subject of the relative clause, and c’est/ce sont… que when highlighting its direct object or another complement. This helps identify what exactly is being contrasted.",
        "examples": [
          {
            "french": "C’est la traductrice qui a modifié la phrase.",
            "english": "It was the translator who changed the sentence."
          },
          {
            "french": "C’est cette phrase que la traductrice a modifiée.",
            "english": "It was this sentence that the translator changed."
          }
        ]
      },
      {
        "title": "Agreement and syntax",
        "explanation": "The verb in the relative clause agrees with its actual subject. A preceding direct object may trigger participle agreement with avoir, as in « la phrase qu’elle a modifiée ».",
        "examples": [
          {
            "french": "Ce sont les lecteurs qui choisissent.",
            "english": "It is the readers who choose."
          },
          {
            "french": "C’est la note qu’il a retrouvée.",
            "english": "It is the note that he found again."
          }
        ]
      },
      {
        "title": "Rhetorical effect",
        "explanation": "Focus constructions can make a point clearer or frame a dispute. Used excessively, they may sound polemical; in neutral synthesis, balance focus with direct sentences.",
        "examples": [
          {
            "french": "Ce n’est pas le prix qui pose problème, mais le délai.",
            "english": "It is not the price that is the problem, but the delay."
          },
          {
            "french": "C’est surtout la méthode que l’on devrait discuter.",
            "english": "It is above all the method we should discuss."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "C’est Claire ___ a rédigé le rapport. (focus on Claire)",
        "answer": "qui",
        "hint": "Claire is subject of a rédigé."
      },
      {
        "sentence": "C’est le rapport ___ Claire a rédigé.",
        "answer": "que",
        "hint": "Report is direct object."
      },
      {
        "sentence": "C’est cette décision qu’ils ont ___. (contester)",
        "answer": "contestée",
        "hint": "Direct object preceding avoir: feminine singular."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 7,
    "id": "b2-g19",
    "title": "Conceding an argument and structuring counterargument",
    "description": "B2 grammar: Conceding an argument and structuring counterargument. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Build a fair concession",
        "explanation": "A balanced argument acknowledges a defensible opposing point before explaining its limitation: certes... mais; il est vrai que... toutefois; bien que + subjunctive. Concession is not the same as agreement.",
        "examples": [
          {
            "french": "Certes, cette mesure a un coût, mais son bénéfice social peut le justifier.",
            "english": "Admittedly this measure has a cost, but its social benefit may justify it."
          },
          {
            "french": "Il est vrai que le tourisme crée des emplois; toutefois, il peut fragiliser le logement.",
            "english": "It is true tourism creates jobs; however, it can strain housing."
          }
        ]
      },
      {
        "title": "Add qualification and evidence",
        "explanation": "Use en revanche for contrast, néanmoins for concession and à condition que + subjunctive for requirements. Evidence must relate to the exact claim being discussed.",
        "examples": [
          {
            "french": "La solution est ambitieuse; néanmoins, ses effets restent à mesurer.",
            "english": "The solution is ambitious; nevertheless, its effects remain to be measured."
          },
          {
            "french": "Le dispositif peut fonctionner à condition que les critères soient publics.",
            "english": "The scheme can work provided the criteria are public."
          }
        ]
      },
      {
        "title": "Avoid false oppositions",
        "explanation": "A strong B2 argument separates legitimate interests instead of reducing a debate to two caricatures. Restate the opposing position accurately before responding.",
        "examples": [
          {
            "french": "Le débat ne se limite pas à choisir entre économie et solidarité.",
            "english": "The debate is not limited to choosing between economy and solidarity."
          },
          {
            "french": "Une objection fondée mérite une réponse précise.",
            "english": "A justified objection deserves a precise answer."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___ cette mesure soit utile, elle doit rester proportionnée. (although)",
        "answer": "Bien que / Quoique",
        "hint": "Concessive subjunctive clause."
      },
      {
        "sentence": "L’idée paraît séduisante; ___, son coût doit être vérifié. (nevertheless)",
        "answer": "néanmoins / toutefois / cependant / pourtant",
        "hint": "Nuanced concession."
      },
      {
        "sentence": "Le plan sera accepté à condition que les chiffres ___ publics. (être)",
        "answer": "soient",
        "hint": "Subjunctive after à condition que."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 7,
    "id": "b2-g20",
    "title": "Reported questions and embedded interrogatives",
    "description": "B2 grammar: Reported questions and embedded interrogatives. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Yes/no questions",
        "explanation": "Use si for embedded yes/no questions. The embedded clause uses statement word order; do not keep a question mark or est-ce que inside the subordinate clause.",
        "examples": [
          {
            "french": "« La mairie publiera-t-elle le dossier ? » → On demande si la mairie publiera le dossier.",
            "english": "“Will the council publish the file?” → People ask whether the council will publish the file."
          },
          {
            "french": "Je voudrais savoir si la réunion est maintenue.",
            "english": "I would like to know whether the meeting is still scheduled."
          }
        ]
      },
      {
        "title": "Information questions",
        "explanation": "Keep qui, où, quand, comment, pourquoi as interrogative words. Use ce que/ce qui with what, depending on syntactic role; avoid inversion in the subordinate clause.",
        "examples": [
          {
            "french": "Expliquez-nous pourquoi le calendrier a changé.",
            "english": "Explain to us why the schedule changed."
          },
          {
            "french": "Nous ignorons ce qui a provoqué le retard.",
            "english": "We do not know what caused the delay."
          }
        ]
      },
      {
        "title": "Register and courtesy",
        "explanation": "Indirect questions soften requests in professional contexts: pourriez-vous préciser…? / je souhaiterais savoir… . Check tense sequence when the introducing verb is in the past.",
        "examples": [
          {
            "french": "Pourriez-vous indiquer comment les recours seront examinés ?",
            "english": "Could you indicate how the appeals will be reviewed?"
          },
          {
            "french": "Elle a demandé si le dossier était prêt.",
            "english": "She asked whether the file was ready."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "« Est-il disponible ? » → Elle demande ___ est disponible.",
        "answer": "s’il",
        "hint": "Embedded yes/no question with si + il elision."
      },
      {
        "sentence": "Nous voulons comprendre ___ la décision a été prise. (why)",
        "answer": "pourquoi",
        "hint": "Indirect interrogative word."
      },
      {
        "sentence": "Je ne sais pas ___ doit répondre. (who, subject)",
        "answer": "qui",
        "hint": "Qui is subject of doit répondre."
      }
    ]
  },
  {
    "level": "B2",
    "unit": 7,
    "id": "b2-g21",
    "title": "Past subjunctive for reactions to completed events",
    "description": "B2 grammar: Past subjunctive for reactions to completed events. English analysis of form, meaning, context, register and constraints.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Present vs past subjunctive",
        "explanation": "The past subjunctive uses avoir/être in the present subjunctive + past participle. It presents an event as completed relative to the reaction, wish or judgement in the main clause.",
        "examples": [
          {
            "french": "Je regrette qu’il ait quitté la réunion.",
            "english": "I regret that he left the meeting."
          },
          {
            "french": "Nous sommes heureux qu’elle soit arrivée.",
            "english": "We are glad she has arrived."
          }
        ]
      },
      {
        "title": "Agreement and auxiliary",
        "explanation": "Use the same auxiliary selection as in compound tenses. With être, participle agreement follows the subject; with avoir, preceding direct objects can require agreement.",
        "examples": [
          {
            "french": "Il est possible qu’elles soient parties.",
            "english": "They may have left."
          },
          {
            "french": "Je suis surpris qu’il ait reçu la lettre.",
            "english": "I am surprised he received the letter."
          }
        ]
      },
      {
        "title": "When not to use it",
        "explanation": "After certainty expressions like je sais que, choose indicative even for completed events. The subjunctive is selected by the matrix expression, not by whether the subordinate verb is past.",
        "examples": [
          {
            "french": "Je sais qu’il a terminé.",
            "english": "I know he finished."
          },
          {
            "french": "Je doute qu’il ait terminé.",
            "english": "I doubt he has finished."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Je regrette qu’elle ___ si tôt. (partir; past subjunctive)",
        "answer": "soit partie",
        "hint": "Past subjunctive with être and feminine agreement."
      },
      {
        "sentence": "Il est possible qu’ils ___ la lettre. (recevoir; past subjunctive)",
        "answer": "aient reçu",
        "hint": "Avoir present subjunctive + reçu."
      },
      {
        "sentence": "Je sais qu’il ___ le dossier. (finir; indicative past)",
        "answer": "a fini",
        "hint": "Certainty takes indicative."
      }
    ]
  }
];
