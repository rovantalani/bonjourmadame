import type { GrammarLesson } from '../../../types/lectures/grammar';

export const grammarC1: GrammarLesson[] = [
  {
    "level": "C1",
    "unit": 1,
    "id": "c1-g01",
    "title": "Calibrating claims: apparent certainty and stance",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Evidence and distance",
        "explanation": "Impersonal il semble que commonly takes the subjunctive when a claim is presented as an inference rather than a verified fact. In Il semble que les données soient incomplètes, the speaker withholds certainty; this is not the same as saying Les données sont incomplètes. Other markers such as selon, à ce stade and sous réserve de help locate responsibility for a proposition. Avoid treating every caution marker as interchangeable: their source and degree of commitment differ.",
        "examples": [
          {
            "french": "Il semble que le document soit incomplet.",
            "english": "The document appears to be incomplete."
          },
          {
            "french": "À ce stade, la décision ne semble pas définitive.",
            "english": "At present, the decision does not appear final."
          }
        ]
      },
      {
        "title": "Speaker perspective and mood",
        "explanation": "Il me semble que normally introduces a personal judgment and usually takes the indicative in affirmative statements; the choice may shift under negation or questioning. A clause with il est certain que generally takes the indicative in the affirmative. Mood selection is not a mechanical measure of truth: it also reflects syntactic construction and the speaker's stance. In formal argument, identify the evidence before escalating an inference into a statement of fact.",
        "examples": [
          {
            "french": "Il me semble que le délai est trop court.",
            "english": "It seems to me that the deadline is too short."
          },
          {
            "french": "Je ne crois pas que la mesure soit suffisante.",
            "english": "I do not believe the measure is sufficient."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Il semble, sans que nous puissions le confirmer, que les résultats ___ (être) provisoires.",
        "answer": "soient",
        "hint": "Subjunctive after impersonal il semble que."
      },
      {
        "sentence": "Il me semble que votre conclusion ___ (reposer) sur deux sources.",
        "answer": "repose",
        "hint": "Indicative is usual in this affirmative personal-statement construction."
      },
      {
        "sentence": "Je ne crois pas que cette information ___ (être) fiable.",
        "answer": "soit",
        "hint": "Negated belief ordinarily triggers the subjunctive."
      },
      {
        "sentence": "Il est certain que le comité ___ (disposer) du rapport.",
        "answer": "dispose",
        "hint": "Affirmative certainty normally uses the indicative."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 1,
    "id": "c1-g02",
    "title": "Complex relative reference: dont, auquel, duquel",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Verb government determines the relative",
        "explanation": "A verb or adjective that governs à often calls for auquel, à laquelle, auxquels or auxquelles when the antecedent is a thing or institution. With a person, à qui is often more natural. Use dont when the antecedent supplies a de-complement: les données dont nous disposons. Do not double the preposition: *dont nous disposons de* is not standard. Distinguish whose relationship belongs to the noun and whose belongs to the relative verb.",
        "examples": [
          {
            "french": "Les critères auxquels la décision répond sont publics.",
            "english": "The criteria the decision meets are public."
          },
          {
            "french": "Les témoignages dont elle se souvient sont précis.",
            "english": "The testimonies she remembers are precise."
          }
        ]
      },
      {
        "title": "Compound forms and clarity",
        "explanation": "For de after complex prepositions such as à côté de or au sujet de, use duquel/de laquelle/desquels/desquelles where appropriate rather than automatically using dont. Sometimes a simpler sentence or two independent clauses is clearer than a heavily nested relative. Advanced control is the ability to manage reference without ambiguity, not merely to produce the longest possible clause.",
        "examples": [
          {
            "french": "Le bâtiment à côté duquel nous travaillons est ancien.",
            "english": "The building next to which we work is old."
          },
          {
            "french": "La chercheuse à qui j’ai écrit a répondu.",
            "english": "The researcher I wrote to replied."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Les documents ___ nous avons besoin sont archivés.",
        "answer": "dont",
        "hint": "Avoir besoin de takes de."
      },
      {
        "sentence": "Voici les critères ___ cette grille répond.",
        "answer": "auxquels",
        "hint": "Répondre à + plural masculine criteria."
      },
      {
        "sentence": "Le jardin à côté ___ se trouve la salle est ouvert.",
        "answer": "duquel",
        "hint": "À côté de + masculine singular antecedent."
      },
      {
        "sentence": "Complétez avec un pronom relatif simple : La collègue à ___ nous avons confié le dossier est partie.",
        "answer": "qui",
        "hint": "Personal antecedent with à qui."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 1,
    "id": "c1-g03",
    "title": "Focus structures and informational emphasis",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Cleft constructions",
        "explanation": "C’est X qui/que separates the focused element from the background of an utterance. C’est le montage qui a suscité la réaction focuses the subject; C’est cette version que les auditeurs ont retenue focuses the direct object. Agreement and verb selection still follow the underlying syntax. This construction may correct an assumption without asserting that other factors are entirely irrelevant.",
        "examples": [
          {
            "french": "C’est la date qui manque au dossier.",
            "english": "It is the date that is missing from the file."
          },
          {
            "french": "C’est cette hypothèse que nous contestons.",
            "english": "It is this hypothesis that we dispute."
          }
        ]
      },
      {
        "title": "Ce qui, ce que and discourse packaging",
        "explanation": "Ce qui functions as the subject of its clause, while ce que functions as its object. Both can take an entire proposition as their reference: ce qui importe, c’est la méthode. The pattern ce dont introduces a de-complement. A sentence may use such framing to orient the reader to a criterion or contrast, but excessive repetition makes argumentation cumbersome.",
        "examples": [
          {
            "french": "Ce qui importe, c’est la vérification.",
            "english": "What matters is verification."
          },
          {
            "french": "Ce dont nous avons besoin, c’est d’un calendrier.",
            "english": "What we need is a timetable."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "C’est la méthode ___ garantit la fiabilité.",
        "answer": "qui",
        "hint": "Focuses the subject."
      },
      {
        "sentence": "C’est ce passage ___ les lecteurs ont contesté.",
        "answer": "que",
        "hint": "Focuses the direct object."
      },
      {
        "sentence": "Ce ___ surprend, c’est l’absence de date.",
        "answer": "qui",
        "hint": "Subject of surprend."
      },
      {
        "sentence": "Ce ___ le rapport affirme reste discutable.",
        "answer": "que",
        "hint": "Object of affirme."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 2,
    "id": "c1-g04",
    "title": "Nominalization and responsible institutional prose",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Information density and actor suppression",
        "explanation": "Nominalization turns a process into a noun phrase: dématérialiser les demandes becomes la dématérialisation des demandes. This allows concise, cross-referenced administrative writing and precise topic management, but may suppress the actor, timeframe or affected group. A noun such as rationalisation does not itself tell the reader who will reduce what. When explaining consequences to non-specialists, restore agents and actions wherever possible.",
        "examples": [
          {
            "french": "La modification du calendrier nécessite une consultation.",
            "english": "Changing the timetable requires consultation."
          },
          {
            "french": "La commission modifiera le calendrier après consultation.",
            "english": "The committee will change the timetable after consultation."
          }
        ]
      },
      {
        "title": "Packaging and unpacking information",
        "explanation": "Use an infinitive clause, relative clause or finite verb to unpack an over-compressed noun phrase. Avoid implying that nominal style is intrinsically dishonest; its appropriateness depends on purpose, readership and the information omitted. Good C1 register control alternates between condensed technical terms and explicit clauses, making the implied relationships recoverable.",
        "examples": [
          {
            "french": "La validation des candidatures aura lieu lundi.",
            "english": "Applications will be validated on Monday."
          },
          {
            "french": "L’équipe validera les candidatures lundi.",
            "english": "The team will validate applications on Monday."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Transformer « la commission évalue les dossiers » en un groupe nominal : « l’___ des dossiers ».",
        "answer": "évaluation",
        "hint": "Nominalization of évaluer."
      },
      {
        "sentence": "Qui agit dans « La décision sera notifiée » ? La forme est ___.",
        "answer": "passive",
        "hint": "It omits the agent unless a par phrase specifies one."
      },
      {
        "sentence": "Reformuler « la réduction des horaires » avec un verbe : « La direction ___ les horaires ».",
        "answer": "réduit",
        "hint": "Name the decision-maker explicitly."
      },
      {
        "sentence": "Dans « le lancement du programme », le noyau nominal est « ___ ».",
        "answer": "lancement",
        "hint": "The nominal head names an action as an entity."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 2,
    "id": "c1-g05",
    "title": "Concession: bien que, quoique, encore que",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Concessive subordinators and mood",
        "explanation": "Bien que and quoique take the subjunctive when introducing a circumstance which does not prevent the main-clause outcome. Use the subjunctive even for a conceded fact: Bien que le délai soit court, nous participerons. Do not confuse quoique (although) with quoi que (whatever). Concession is a rhetorical relationship between propositions, not a way of labeling information as doubtful.",
        "examples": [
          {
            "french": "Bien que la mesure soit coûteuse, elle est nécessaire.",
            "english": "Although the measure is expensive, it is necessary."
          },
          {
            "french": "Quoique les avis divergent, la réunion continue.",
            "english": "Although opinions differ, the meeting continues."
          }
        ]
      },
      {
        "title": "Qualified reservations",
        "explanation": "Encore que can introduce a reservation or self-correction and is more literary or carefully argued than bien que. French often prefers cependant, toutefois or cela dit when the writer is connecting independent sentences rather than subordinating a clause. Distinguish assertion from qualification and avoid automatically inserting concessive formulas in contexts that simply express cause.",
        "examples": [
          {
            "french": "La proposition est acceptable, encore que son coût reste à préciser.",
            "english": "The proposal is acceptable, although its cost remains to be clarified."
          },
          {
            "french": "Le projet progresse. Toutefois, plusieurs risques subsistent.",
            "english": "The project is making progress. However, several risks remain."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Bien que les analyses ___ (être) convergentes, nous poursuivons l’enquête.",
        "answer": "soient",
        "hint": "Subjunctive after bien que."
      },
      {
        "sentence": "___ les délais soient contraignants, nous maintenons la consultation. (although)",
        "answer": "Quoique / Bien que",
        "hint": "A one-word concessive subordinator."
      },
      {
        "sentence": "La réforme est utile ; ___, ses effets restent incertains. (however)",
        "answer": "toutefois / néanmoins / cependant / pourtant",
        "hint": "Independent-sentence contrast."
      },
      {
        "sentence": "La proposition convient, encore que son coût ___ (rester) incertain.",
        "answer": "reste",
        "hint": "Subjunctive present of rester; same surface as indicative."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 2,
    "id": "c1-g06",
    "title": "Institutional voice: passive and se faire",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Passive agency and accountability",
        "explanation": "The passive shifts topical focus to an action or an affected party: Le dossier a été transmis. This does not erase the agent grammatically if par is supplied, but institutional prose frequently omits it. Compare La direction a transmis le dossier. The choice should reflect relevant information: who acted, who suffered the effect and which authority is answerable for correction.",
        "examples": [
          {
            "french": "La décision a été signée par la directrice.",
            "english": "The decision was signed by the director."
          },
          {
            "french": "La directrice a signé la décision.",
            "english": "The director signed the decision."
          }
        ]
      },
      {
        "title": "Se faire + infinitive",
        "explanation": "Se faire followed by an infinitive often presents an event from the affected person's standpoint, frequently in an unpleasant or unexpected context: elle s’est fait refuser l’accès. The participle fait remains invariable before an infinitive: elle s’est fait notifier, not *faite notifier*. Distinguish this from a true reflexive participle agreeing with a preceding direct object. Choose active voice when precise responsibility matters.",
        "examples": [
          {
            "french": "Elle s’est fait refuser l’entrée.",
            "english": "She was refused entry."
          },
          {
            "french": "Ils se sont fait remettre une copie.",
            "english": "They were given a copy."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Compléter : La décision ___ été rendue publique.",
        "answer": "a",
        "hint": "Passive in passé composé of être."
      },
      {
        "sentence": "Elle s’est ___ expliquer la procédure.",
        "answer": "fait",
        "hint": "Fait is invariable before an infinitive."
      },
      {
        "sentence": "Mettre à l’actif : « La demande a été examinée par le comité. » → « Le comité ___ la demande. »",
        "answer": "a examiné",
        "hint": "Restore the agent."
      },
      {
        "sentence": "Dans « Les agents ont été informés », « informés » s’accorde avec « ___ ».",
        "answer": "agents",
        "hint": "The passive participle agrees with the subject."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 3,
    "id": "c1-g07",
    "title": "Past counterfactuals and mixed consequences",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Si + pluperfect and conditional past",
        "explanation": "For an unreal situation in the past, use si + plus-que-parfait in the condition and the conditional past in the result: Si nous avions anticipé, nous aurions évité le retard. Never write *si nous aurions anticipé* in this standard construction. The scenario evaluates what might have happened, not what did happen. Include caution when causal evidence is incomplete.",
        "examples": [
          {
            "french": "Si elle avait relu le contrat, elle aurait vu la clause.",
            "english": "If she had reread the contract, she would have seen the clause."
          },
          {
            "french": "Si nous avions attendu, le coût aurait augmenté.",
            "english": "If we had waited, the cost would have risen."
          }
        ]
      },
      {
        "title": "Mixed time frames",
        "explanation": "A past counterfactual can have a present consequence: Si le comité avait financé l’étude, nous disposerions aujourd’hui de données. Choose the conditional present for a current hypothetical result; do not mechanically make both clauses past. Use auraient pu or aurait probablement to avoid confusing a counterfactual explanation with an established cause.",
        "examples": [
          {
            "french": "Si le dossier avait été conservé, nous pourrions le vérifier maintenant.",
            "english": "If the file had been kept, we could check it now."
          },
          {
            "french": "Ils auraient pu limiter les risques.",
            "english": "They might have been able to limit the risks."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Si le rapport avait été publié, nous ___ (pouvoir) le consulter.",
        "answer": "aurions pu",
        "hint": "Past conditional result."
      },
      {
        "sentence": "Si elle avait appelé, le bureau lui ___ (répondre).",
        "answer": "aurait répondu",
        "hint": "Past conditional with répondre."
      },
      {
        "sentence": "Si nous avions conservé ces notes, nous les ___ (avoir) encore.",
        "answer": "aurions",
        "hint": "Present counterfactual consequence of a past condition."
      },
      {
        "sentence": "Dans une condition passée non réalisée, quel temps suit si ?",
        "answer": "plus-que-parfait",
        "hint": "Not the conditional in the si clause."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 3,
    "id": "c1-g08",
    "title": "Future perfect, retrospective judgment and completion",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Reference time in the future",
        "explanation": "Futur antérieur describes completion before a later future reference point: D’ici lundi, le comité aura déposé son avis. It may also express an inference about a past situation in some discourse contexts; the intended reading depends on time adverbials and evidence. Do not conflate an announced deadline with a guarantee of success.",
        "examples": [
          {
            "french": "Quand nous aurons vérifié les chiffres, nous publierons.",
            "english": "Once we have checked the figures, we will publish."
          },
          {
            "french": "D’ici juin, les équipes auront terminé la collecte.",
            "english": "By June, teams will have completed collection."
          }
        ]
      },
      {
        "title": "Contrasting posteriority and hindsight",
        "explanation": "Conditional past can describe a result contingent on an unrealized condition, report an unverified claim or express regret. Context distinguishes Il aurait accepté si… from Selon un témoin, il aurait accepté. C1 learners must specify whether uncertainty is logical, evidential or emotional, rather than treating all conditional forms as vague synonyms.",
        "examples": [
          {
            "french": "Il aurait signé, selon deux sources.",
            "english": "He reportedly signed, according to two sources."
          },
          {
            "french": "Nous aurions dû informer les usagers.",
            "english": "We should have informed users."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "D’ici vendredi, ils ___ (finaliser) l’enquête.",
        "answer": "auront finalisé",
        "hint": "Future perfect, third-person plural."
      },
      {
        "sentence": "Quand j’___ (relire) la note, je l’enverrai.",
        "answer": "aurai relu",
        "hint": "Future perfect, first-person singular."
      },
      {
        "sentence": "Selon une information que la presse n’a pu confirmer, le président ___ (quitter) ses fonctions.",
        "answer": "aurait quitté",
        "hint": "Journalistic conditional for an unconfirmed report."
      },
      {
        "sentence": "Nous ___ (devoir) consulter les riverains plus tôt.",
        "answer": "aurions dû",
        "hint": "Conditional past of devoir expresses retrospective obligation."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 3,
    "id": "c1-g09",
    "title": "Conditional reporting and differentiated attribution",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "According to which perspective",
        "explanation": "Selon que introduces alternatives with the indicative when the speaker contrasts observed or envisaged configurations: Selon que l’on compare les ménages ou les quartiers, le résultat change. It is not interchangeable with selon + noun, which attributes a claim to a source. C1 reporting must distinguish a speaker's words, the reporter's synthesis and the inference the reader is invited to make.",
        "examples": [
          {
            "french": "Selon que l’on mesure le coût ou l’accès, les conclusions diffèrent.",
            "english": "Depending on whether we measure cost or access, the conclusions differ."
          },
          {
            "french": "Selon le rapport, les données restent provisoires.",
            "english": "According to the report, the data remain provisional."
          }
        ]
      },
      {
        "title": "Attribution and epistemic scope",
        "explanation": "The conditional may signal an unconfirmed claim in journalistic language: la société aurait modifié les chiffres. It does not erase the need for an identifiable source and may sound evasive when used without one. Where possible, write selon deux responsables interrogés or describe what the documents show directly. Differentiate quotation, paraphrase and inference in the same paragraph.",
        "examples": [
          {
            "french": "D’après deux témoins, le contrat aurait été modifié.",
            "english": "According to two witnesses, the contract was reportedly altered."
          },
          {
            "french": "Le compte rendu confirme que la réunion a eu lieu.",
            "english": "The minutes confirm that the meeting took place."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___ que l’on retienne les coûts ou les délais, la conclusion diffère.",
        "answer": "Selon",
        "hint": "Introduces contrasted criteria."
      },
      {
        "sentence": "___ l’enquête, la méthode reste discutable.",
        "answer": "Selon",
        "hint": "Source attribution with a noun."
      },
      {
        "sentence": "Le projet ___ (être) annulé, selon un média, mais rien n’est confirmé.",
        "answer": "aurait été",
        "hint": "Reported but unconfirmed event."
      },
      {
        "sentence": "Le rapport ___ (confirmer) que la réunion s’est tenue.",
        "answer": "confirme",
        "hint": "Present reporting of a verified document."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 4,
    "id": "c1-g10",
    "title": "Temporal subordination: avant que vs après que",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Before and after: prescribed moods",
        "explanation": "Avant que introduces a prospective or not-yet-realized event relative to the main clause, and standard formal French uses the subjunctive. Après que describes an event treated as completed and standard grammar calls for the indicative, even though the subjunctive is widespread in contemporary usage. Write Après que les équipes ont terminé, non *aient terminé* in a formal norm-sensitive exercise.",
        "examples": [
          {
            "french": "Avant que les portes ne ferment, consultez le programme.",
            "english": "Before the doors close, consult the programme."
          },
          {
            "french": "Après que la commission a voté, le rapport a paru.",
            "english": "After the committee voted, the report appeared."
          }
        ]
      },
      {
        "title": "Expletive ne and no-negation traps",
        "explanation": "The optional ne in avant que ... ne is an expletive and does not negate the subordinate clause; ne...pas would. It is associated with elevated written register and is not compulsory. Temporal clauses can also be rewritten with avant de + infinitive when both clauses have the same understood subject. Do not use this infinitive shortcut when the subjects differ.",
        "examples": [
          {
            "french": "Avant de publier, nous relisons les noms.",
            "english": "Before publishing, we reread the names."
          },
          {
            "french": "Avant qu’elle ne parte, nous la remercierons.",
            "english": "Before she leaves, we will thank her."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Avant que vous ___ (partir), veuillez vérifier la liste.",
        "answer": "partiez",
        "hint": "Subjunctive after avant que."
      },
      {
        "sentence": "Après qu’ils ___ (terminer) l’étude, ils ont publié le bilan.",
        "answer": "ont terminé",
        "hint": "Indicative compound past after après que."
      },
      {
        "sentence": "Le ne de « avant qu’il ne vienne » est dit ___.",
        "answer": "explétif",
        "hint": "It is not a negative marker."
      },
      {
        "sentence": "Même sujet : « Avant ___ (envoyer) le message, je le relis ».",
        "answer": "d’envoyer",
        "hint": "Avant de + infinitive when subject is shared."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 4,
    "id": "c1-g11",
    "title": "Retrospective modality: duty, possibility and regret",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Evaluating unrealized obligations",
        "explanation": "Conditional past with devoir expresses a retrospective duty not fulfilled: Nous aurions dû prévenir les habitants. With pouvoir, it evokes an opportunity or possibility: nous aurions pu demander une expertise. Vouloir often expresses a wish whose fulfillment is uncertain or denied. Always identify what actually happened before interpreting an unrealized alternative.",
        "examples": [
          {
            "french": "Elle aurait dû préciser la date.",
            "english": "She should have specified the date."
          },
          {
            "french": "Nous aurions pu différer la réunion.",
            "english": "We could have postponed the meeting."
          }
        ]
      },
      {
        "title": "Keeping evaluation proportionate",
        "explanation": "Regret constructions such as J’aurais aimé que ... take the subjunctive in the subordinate clause: J’aurais aimé qu’ils répondent. The form does not establish that the imagined action would have solved the problem. A C1 argument distinguishes a warranted criticism from hindsight bias and from unsupported speculation about motives.",
        "examples": [
          {
            "french": "J’aurais aimé que vous puissiez venir.",
            "english": "I would have liked you to be able to come."
          },
          {
            "french": "Il aurait mieux valu consulter les personnes concernées.",
            "english": "It would have been better to consult those concerned."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Nous ___ (devoir) informer le public plus tôt.",
        "answer": "aurions dû",
        "hint": "Retrospective obligation, nous."
      },
      {
        "sentence": "Elle ___ (pouvoir) contacter le service directement.",
        "answer": "aurait pu",
        "hint": "Missed possibility."
      },
      {
        "sentence": "J’aurais aimé qu’ils ___ (répondre) avant lundi. (subjonctif présent)",
        "answer": "répondent",
        "hint": "Subjunctive after a wish."
      },
      {
        "sentence": "Il ___ (valoir) mieux préciser les conditions.",
        "answer": "aurait",
        "hint": "Il aurait mieux valu, conditional past."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 4,
    "id": "c1-g12",
    "title": "Restriction, omission and sans que",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Restrictive ne ... que",
        "explanation": "Ne ... que means only and is not a negation equivalent to ne ... pas. It restricts an element of the clause: Je ne retiens que deux témoignages. Its position matters: Je n’ai vu que Marie identifies the only person seen, not the only action. In speech, ne may disappear, but keep the full form in formal writing. Avoid combining a restrictive formula with a contradictory claim of total absence.",
        "examples": [
          {
            "french": "Je ne possède que deux versions.",
            "english": "I have only two versions."
          },
          {
            "french": "Elle n’a consulté que les archives publiques.",
            "english": "She consulted only the public archives."
          }
        ]
      },
      {
        "title": "Without an event occurring",
        "explanation": "Sans que introduces a subordinate event that does not take place, and the verb normally takes the subjunctive: sans que personne le sache. It differs from sans + infinitive, used when the subject is shared: elle est partie sans prévenir. Certain writers add an expletive ne in the sans que clause; it is unnecessary in current neutral French and can obscure meaning.",
        "examples": [
          {
            "french": "La note a circulé sans que le comité soit informé.",
            "english": "The note circulated without the committee being informed."
          },
          {
            "french": "Il est parti sans expliquer sa décision.",
            "english": "He left without explaining his decision."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Le musée ne présente ___ trois objets de cette époque.",
        "answer": "que",
        "hint": "Restrictive ne...que."
      },
      {
        "sentence": "Elle a publié le rapport sans que nous ___ (savoir) pourquoi.",
        "answer": "sachions",
        "hint": "Subjunctive after sans que."
      },
      {
        "sentence": "Sujet identique : « Il est parti sans ___ ». (prévenir)",
        "answer": "prévenir",
        "hint": "Use infinitive after sans when the subject is shared."
      },
      {
        "sentence": "Dans « Nous ne retenons que cette hypothèse », « que » signifie ___.",
        "answer": "seulement",
        "hint": "Restrictive meaning, not a full negation."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 5,
    "id": "c1-g13",
    "title": "Layered causality and stated consequences",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Causation with responsible scope",
        "explanation": "À force de + infinitive/noun implies a cumulative process, often through repetition; faute de + noun/infinitive foregrounds the lack of a condition or resource. These are not neutral synonyms for parce que. The former emphasizes accumulation and the latter a missing prerequisite. In public policy, check whether the evidence actually supports the causal interpretation before making a rhetorical chain sound inevitable.",
        "examples": [
          {
            "french": "À force de reporter les réparations, le coût a augmenté.",
            "english": "Through repeatedly postponing repairs, the cost rose."
          },
          {
            "french": "Faute de moyens, le service a fermé plus tôt.",
            "english": "For lack of resources, the service closed earlier."
          }
        ]
      },
      {
        "title": "Result clauses and intended purpose",
        "explanation": "De sorte que may express an observed consequence with the indicative or an intended result with the subjunctive in a purposive context. To avoid ambiguity, use de manière à + infinitive for an intended action when subjects align. C1 prose should clarify whether a policy produced a consequence or was designed to produce one.",
        "examples": [
          {
            "french": "Les données sont publiées, de sorte que chacun peut les vérifier.",
            "english": "The data are published, so everyone can verify them."
          },
          {
            "french": "Publiez les tableaux de sorte que chacun puisse comparer.",
            "english": "Publish the tables so that everyone can compare."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___ de financement, l’équipe a réduit le projet.",
        "answer": "Faute",
        "hint": "Absence of a needed resource."
      },
      {
        "sentence": "___ de remettre la décision, les risques se sont aggravés.",
        "answer": "À force",
        "hint": "Repeated postponement."
      },
      {
        "sentence": "Les critères sont transparents, de sorte que les membres ___ (pouvoir) les vérifier.",
        "answer": "peuvent",
        "hint": "Indicative for an actual consequence."
      },
      {
        "sentence": "Organisons une réunion de sorte que chacun ___ (pouvoir) répondre.",
        "answer": "puisse",
        "hint": "Subjunctive for intended purpose."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 5,
    "id": "c1-g14",
    "title": "Hypothetical prerequisites and conditional clauses",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "A condition is not a prediction",
        "explanation": "À supposer que normally takes the subjunctive, introducing a condition one is willing to grant for argument's sake. Pourvu que also takes the subjunctive, emphasizing a sufficient or desirable condition. These are distinct from si + indicative, where tense choice interacts with likelihood and time. Conditional planning should identify the prerequisites whose failure would change the decision.",
        "examples": [
          {
            "french": "À supposer que le budget soit voté, le chantier pourrait commencer.",
            "english": "Supposing the budget is approved, work could begin."
          },
          {
            "french": "Pourvu que la liaison soit fiable, le trajet restera possible.",
            "english": "Provided the connection is reliable, the trip will remain possible."
          }
        ]
      },
      {
        "title": "Responsibility in conditional planning",
        "explanation": "A formal plan may attach a clause suspensive or review mechanism to a proposed date. Connect the grammatical conditional to measurable criteria rather than writing impossible-to-test assurances. Avoid pourvu que with indicative in formal edited French; use provided evidence and explain whether a stated prerequisite is likely to be satisfied.",
        "examples": [
          {
            "french": "Si les délais sont respectés, l’ouverture aura lieu en juin.",
            "english": "If deadlines are met, the opening will be in June."
          },
          {
            "french": "À supposer que les données soient exactes, la conclusion reste fragile.",
            "english": "Even assuming the data are correct, the conclusion remains fragile."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "À supposer que l’étude ___ (être) concluante, nous poursuivrons.",
        "answer": "soit",
        "hint": "Subjunctive after à supposer que."
      },
      {
        "sentence": "Pourvu que les usagers ___ (avoir) un accès réel, la mesure sera utile.",
        "answer": "aient",
        "hint": "Subjunctive after pourvu que."
      },
      {
        "sentence": "Si les tarifs ___ (baisser), davantage de personnes viendront.",
        "answer": "baissent",
        "hint": "Indicative present after si for a real future possibility."
      },
      {
        "sentence": "À supposer que vous ___ (pouvoir) participer, quel serait votre rôle ?",
        "answer": "puissiez",
        "hint": "Subjunctive present of pouvoir."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 5,
    "id": "c1-g15",
    "title": "Scalar and symmetrical comparison in argument",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "D’autant plus... que",
        "explanation": "D’autant plus + adjective/adverb + que signals that a fact is especially significant because of another fact. It sets a scale and a justification: la mesure est d’autant plus contestée qu’elle touche les plus fragiles. Avoid using it for an unrelated second point. The structure helps a C1 writer articulate proportion or increased salience without overstating causality.",
        "examples": [
          {
            "french": "La baisse est d’autant plus inquiétante qu’elle dure depuis deux ans.",
            "english": "The decline is all the more worrying because it has lasted two years."
          },
          {
            "french": "Cette erreur est d’autant moins excusable qu’elle était signalée.",
            "english": "This error is all the less excusable because it had been flagged."
          }
        ]
      },
      {
        "title": "Autant... autant contrasts",
        "explanation": "Autant A..., autant B... highlights a contrast between two ways of judging, not a mathematically balanced comparison. It often carries parallel clauses: Autant je comprends la nécessité d’agir, autant je conteste cette méthode. Do not collapse it into simple aussi... que, which expresses equality. In formal writing, make the two poles genuinely comparable.",
        "examples": [
          {
            "french": "Autant le projet est ambitieux, autant son calendrier reste vague.",
            "english": "The project is ambitious, but its timetable is just as vague."
          },
          {
            "french": "Autant l’idée séduit, autant sa mise en œuvre inquiète.",
            "english": "As appealing as the idea is, its implementation raises concerns."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "La mesure est d’autant plus urgente ___ les délais raccourcissent.",
        "answer": "que",
        "hint": "Justification of scalar evaluation."
      },
      {
        "sentence": "___ la solution séduit, autant son coût inquiète.",
        "answer": "Autant",
        "hint": "Paired contrast."
      },
      {
        "sentence": "Le risque est d’autant ___ sérieux que les contrôles sont réguliers. (negative scalar)",
        "answer": "moins",
        "hint": "Less serious when checks are regular."
      },
      {
        "sentence": "Cette proposition est d’autant plus plausible ___ les observations convergent.",
        "answer": "que",
        "hint": "Completes explanatory comparison."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 6,
    "id": "c1-g16",
    "title": "Gerundive participation and shared agency",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "En + present participle",
        "explanation": "The gérondif en + participe présent can express simultaneity, manner, condition or means: En comparant les sources, nous avons repéré l’écart. Its implied subject normally matches the subject of the main verb. Avoid *En lisant le rapport, la conclusion apparaît évidente* if it makes the conclusion the implied reader. Repair by naming the perceiver: En lisant le rapport, nous voyons...",
        "examples": [
          {
            "french": "En relisant les chiffres, nous avons découvert une erreur.",
            "english": "By rereading the figures, we found an error."
          },
          {
            "french": "En parlant trop vite, elle risque de brouiller le message.",
            "english": "By speaking too quickly, she risks blurring the message."
          }
        ]
      },
      {
        "title": "Participial cohesion and register",
        "explanation": "Present participles without en can modify a noun or develop an explanatory phrase in formal prose; their use requires attention to attachment. A participial phrase should not float without a clear actor. An elegant C1 sentence is not one that maximizes subordination: prefer a finite relative when the referent could be misread.",
        "examples": [
          {
            "french": "Les personnes participant à l’atelier recevront un compte rendu.",
            "english": "People taking part in the workshop will receive minutes."
          },
          {
            "french": "Les arguments, qui reposent sur deux enquêtes, sont solides.",
            "english": "The arguments, which are based on two surveys, are sound."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___ (comparer) les versions, nous avons précisé les écarts.",
        "answer": "En comparant",
        "hint": "Gérondif, same subject."
      },
      {
        "sentence": "Les habitants ___ (participer) au débat ont reçu les documents.",
        "answer": "participant",
        "hint": "Present participle describing inhabitants."
      },
      {
        "sentence": "Corrigez le sujet : « En analysant les chiffres, l’erreur est visible » → « En analysant les chiffres, ___ voyons l’erreur ».",
        "answer": "nous",
        "hint": "Restore the actual perceiving subject."
      },
      {
        "sentence": "En ___ (relire) la lettre, elle a changé d’avis.",
        "answer": "relisant",
        "hint": "Present participle stem after en."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 6,
    "id": "c1-g17",
    "title": "Narrative present vs journalistic conditional",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Evidential conditional",
        "explanation": "French news prose may use the conditional for a claim that has been reported but not independently established: des personnes auraient quitté la région. Readers need a named source or a clear account of missing confirmation. This is different from the hypothetical conditional used after an unrealized si clause. A cautious form does not authorize an unfounded rumor.",
        "examples": [
          {
            "french": "Selon deux associations, plusieurs familles auraient déménagé.",
            "english": "According to two associations, several families reportedly moved."
          },
          {
            "french": "Si les services avaient fermé, la situation aurait empiré.",
            "english": "If the services had closed, the situation would have worsened."
          }
        ]
      },
      {
        "title": "Present of narration",
        "explanation": "A récit can shift to the present to render a remembered scene vivid: Elle ouvre la porte, regarde la cour et s’en va. The technique does not change the actual date of the events; temporal markers must keep the chronology intelligible. In an academic synthesis, use it sparingly and avoid sliding between narrative present and verifiable current fact without signaling the change.",
        "examples": [
          {
            "french": "En 1984, la famille arrive à la gare et découvre la ville.",
            "english": "In 1984, the family arrives at the station and discovers the town."
          },
          {
            "french": "Aujourd’hui, le bâtiment accueille un centre social.",
            "english": "Today, the building houses a community center."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Selon un communiqué qui n’a pas été vérifié, trois bâtiments ___ (être) évacués.",
        "answer": "auraient été",
        "hint": "Conditional past for unconfirmed report."
      },
      {
        "sentence": "Dans le récit historique : « En 1970, il ___ (entrer) dans l’atelier ».",
        "answer": "entre",
        "hint": "Narrative present."
      },
      {
        "sentence": "Pour que l’on sache à qui attribuer « il aurait perdu le dossier », la source doit être ___.",
        "answer": "précisée / nommée / indiquée / identifiée",
        "hint": "Evidence attribution should be explicit."
      },
      {
        "sentence": "Si elle avait insisté, il ___ (répondre).",
        "answer": "aurait répondu",
        "hint": "Counterfactual, not journalistic, conditional."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 6,
    "id": "c1-g18",
    "title": "Polite distance, institutional advice and social meaning",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Advice without coercion",
        "explanation": "Institutional recommendations often use conditional framing: Il serait souhaitable que les équipes soient consultées. The conditional mitigates the main assertion, while the subordinate subjunctive follows the evaluative construction. This can open dialogue, but excessive distancing may obscure who must act. Distinguish a courteous suggestion from a binding requirement in both wording and accountability.",
        "examples": [
          {
            "french": "Il serait souhaitable que chacun puisse répondre.",
            "english": "It would be desirable for everyone to be able to respond."
          },
          {
            "french": "Nous vous saurions gré de préciser les délais.",
            "english": "We would be grateful if you specified the deadlines."
          }
        ]
      },
      {
        "title": "Register, face and reformulation",
        "explanation": "A reformulation can preserve disagreement without sharpening the attack: Si je vous comprends bien, vous contestez la procédure plutôt que l’objectif. Avoid attributing motives the speaker did not state. C1 mediation involves tracking pragmatic force: a direct objection should not be softened into agreement, and a polite formula should not hide a factual correction.",
        "examples": [
          {
            "french": "Si je vous comprends bien, vous contestez le calendrier.",
            "english": "If I understand you correctly, you contest the timetable."
          },
          {
            "french": "Je voudrais nuancer cette formulation sans en nier l’enjeu.",
            "english": "I would like to qualify that wording without denying its importance."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Il serait souhaitable que la commission ___ (répondre).",
        "answer": "réponde",
        "hint": "Subjunctive after desirable evaluation."
      },
      {
        "sentence": "Nous vous ___ (savoir) gré de transmettre le dossier.",
        "answer": "saurions",
        "hint": "Conditional present in a formal request."
      },
      {
        "sentence": "Si je vous ___ (comprendre) bien, vous contestez la procédure.",
        "answer": "comprends",
        "hint": "Fixed polite reformulation with present."
      },
      {
        "sentence": "Je voudrais ___ cette affirmation sans nier son importance.",
        "answer": "nuancer",
        "hint": "Infinitive after voudrais."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 7,
    "id": "c1-g19",
    "title": "Anaphoric reference across complex arguments",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Avoiding unclear reference chains",
        "explanation": "Demonstratives such as celle-ci, celui-là and cette dernière track entities introduced in an argument. With two feminine noun phrases, cette dernière ordinarily points to the second; the antecedent must still be clear in context. Reference choices can distort the logic of a synthesis even when the factual sentences are correct. Repeat the noun when two plausible antecedents would confuse a reader.",
        "examples": [
          {
            "french": "L’étude et l’enquête diffèrent ; cette dernière porte sur les usages.",
            "english": "The study and the survey differ; the latter concerns usage."
          },
          {
            "french": "Les données sont récentes ; celles-ci restent néanmoins limitées.",
            "english": "The data are recent; these nevertheless remain limited."
          }
        ]
      },
      {
        "title": "Recasting rather than copying source text",
        "explanation": "A critical synthesis does not simply reproduce quotations. It uses controlled anaphora and precise reporting verbs to show what each source contributes and where their scopes differ. Replace vague pronouns like cela with an explicit noun phrase when the conclusion depends on a specific preceding proposition. Alternating repetition and anaphora is a reader-oriented skill, not a ban on repeating words.",
        "examples": [
          {
            "french": "Cette hypothèse ne suffit pas à expliquer les résultats.",
            "english": "That hypothesis is not sufficient to explain the results."
          },
          {
            "french": "La seconde étude contredit la première sur ce point précis.",
            "english": "The second study contradicts the first on this precise point."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Une enquête et une analyse ont paru ; ___ dernière repose sur des entretiens.",
        "answer": "cette",
        "hint": "Cette dernière references the second feminine antecedent."
      },
      {
        "sentence": "Deux articles ont paru ; ___ de mars est plus détaillé.",
        "answer": "celui",
        "hint": "Masculine singular demonstrative pronoun."
      },
      {
        "sentence": "Les deux conclusions divergent ; ___ ne doivent pas être confondues.",
        "answer": "elles",
        "hint": "Plain pronoun with plural antecedent."
      },
      {
        "sentence": "Pour lever une ambiguïté, mieux vaut répéter le ___ concerné.",
        "answer": "nom",
        "hint": "Explicit noun is often clearer than a pronoun."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 7,
    "id": "c1-g20",
    "title": "Subjunctive in concession and minimal conditions",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Concession beyond mechanical doubt",
        "explanation": "Quoique and bien que require the subjunctive to frame a conceded state: Quoique cette hypothèse soit plausible, elle reste insuffisamment testée. This mood does not indicate that the conceded state is false. At C1, make the logical relation visible: a real counterargument can be granted without being treated as decisive.",
        "examples": [
          {
            "french": "Quoique le programme soit utile, son coût doit être évalué.",
            "english": "Although the programme is useful, its cost must be evaluated."
          },
          {
            "french": "Bien que les mesures aient été prises, le problème subsiste.",
            "english": "Although the measures were taken, the problem remains."
          }
        ]
      },
      {
        "title": "Pour peu que and threshold conditions",
        "explanation": "Pour peu que often takes the subjunctive and presents a relatively small condition as enough to produce an outcome: Pour peu qu’on vérifie les sources, les contradictions apparaissent. It may suggest the speaker considers that condition readily fulfilled. This is not the same as pourvu que, which stresses a sufficient or desired condition without necessarily minimizing its size.",
        "examples": [
          {
            "french": "Pour peu qu’on compare les deux textes, l’écart saute aux yeux.",
            "english": "If one so much as compares the two texts, the difference is obvious."
          },
          {
            "french": "Pourvu que les documents soient disponibles, l’analyse reste possible.",
            "english": "Provided the documents are available, analysis remains possible."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Quoique la réforme ___ (présenter) des atouts, elle reste coûteuse.",
        "answer": "présente",
        "hint": "Subjunctive after quoique."
      },
      {
        "sentence": "Pour peu que nous ___ (relire) le dossier, l’erreur apparaît.",
        "answer": "relisions",
        "hint": "Subjunctive after pour peu que."
      },
      {
        "sentence": "Bien que les votes ___ (avoir) lieu, la décision reste contestée.",
        "answer": "aient eu",
        "hint": "Past subjunctive of avoir lieu."
      },
      {
        "sentence": "Pourvu que les documents ___ (être) accessibles, chacun pourra vérifier.",
        "answer": "soient",
        "hint": "Subjunctive after pourvu que."
      }
    ]
  },
  {
    "level": "C1",
    "unit": 7,
    "id": "c1-g21",
    "title": "Rhetorical restriction: encore faut-il que",
    "description": "Advanced C1 grammar in authentic context: meaning, form, stylistic constraints and precise English explanations.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Inverted qualifying condition",
        "explanation": "Encore faut-il que introduces a necessary qualification after an apparently sufficient claim: Le principe est juste ; encore faut-il qu’il soit appliqué. The inversion is lexicalized and the following verb usually takes the subjunctive. It is a useful rhetorical pivot, not a decorative marker to attach to every conclusion. Specify exactly what condition remains unmet.",
        "examples": [
          {
            "french": "La solution paraît simple ; encore faut-il qu’elle soit financée.",
            "english": "The solution looks simple; it still has to be funded."
          },
          {
            "french": "L’accord est possible, à condition que chacun puisse s’exprimer.",
            "english": "An agreement is possible, provided everyone can speak."
          }
        ]
      },
      {
        "title": "Putting objections to work",
        "explanation": "An effective rebuttal identifies the strongest objection, grants what is valid in it and explains why a preferred conclusion survives. Prefer explicit scope markers — sur ce point, dans ces conditions, à cette réserve près — to a sequence of generic toutefois. C1 fluency involves proportionate concession and a conclusion whose strength matches the evidence.",
        "examples": [
          {
            "french": "Cette objection est recevable sur le principe.",
            "english": "This objection is valid in principle."
          },
          {
            "french": "À cette réserve près, nous pouvons approuver le calendrier.",
            "english": "Subject to that reservation, we can approve the timetable."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "La mesure est ambitieuse ; encore faut-il qu’elle ___ (être) applicable.",
        "answer": "soit",
        "hint": "Subjunctive after encore faut-il que."
      },
      {
        "sentence": "Complétez avec l’adjectif qui signifie « digne d’être examinée » : « Sur ce point, votre objection est ___ ».",
        "answer": "recevable",
        "hint": "A valid objection."
      },
      {
        "sentence": "Le financement est obtenu, à condition que les dépenses ___ (rester) contrôlées.",
        "answer": "restent",
        "hint": "Subjunctive after à condition que, surface same as indicative."
      },
      {
        "sentence": "À cette réserve ___, nous acceptons la proposition.",
        "answer": "près",
        "hint": "Fixed concessive phrase."
      }
    ]
  }
];
