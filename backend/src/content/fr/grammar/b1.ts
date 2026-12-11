import type { GrammarLesson } from '../../../types/lectures/grammar';

export const grammarB1: GrammarLesson[] = [
  {
    "level": "B1",
    "unit": 1,
    "id": "b1-g01",
    "title": "The plus-que-parfait: an event before another past event",
    "description": "Learn the plus-que-parfait: an event before another past event with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Use the imperfect of avoir or être and a past participle to describe an action completed before another past reference point. It gives the background to a later event, not simply a more remote date.",
        "examples": [
          {
            "french": "Mon grand-père avait réparé des vélos avant sa retraite.",
            "english": "My grandfather had repaired bicycles before retiring."
          },
          {
            "french": "Elle était partie quand je suis arrivé.",
            "english": "She had left when I arrived."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Avoid using the plus-que-parfait for every old event: first establish the later reference point. Use the passé composé for the later event and the plus-que-parfait for what was already true or complete: Quand je suis arrivé, le film avait commencé.",
        "examples": [
          {
            "french": "Mon grand-père avait réparé des vélos avant sa retraite.",
            "english": "My grandfather had repaired bicycles before retiring."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Quand nous sommes arrivés, le guide ___. (partir; plus-que-parfait)",
        "answer": "était parti",
        "hint": "Earlier completed departure; subject le guide is masculine."
      },
      {
        "sentence": "À 19 h, les invités ___ la salle. (quitter; plus-que-parfait)",
        "answer": "avaient quitté",
        "hint": "Plural subject uses avaient + participle."
      },
      {
        "sentence": "Quand elle a appelé, je ___. (finir; plus-que-parfait)",
        "answer": "avais fini",
        "hint": "Je + avais + fini."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 1,
    "id": "b1-g02",
    "title": "Connecting past events and simultaneous actions",
    "description": "Learn connecting past events and simultaneous actions with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Use quand for a moment, pendant que for simultaneous events and dès que for an immediate succession. Sequence markers help a listener reconstruct what happened rather than hearing a list of unrelated past-tense verbs.",
        "examples": [
          {
            "french": "Pendant que je cherchais des lampes, la directrice appelait un électricien.",
            "english": "While I was looking for lamps, the director was calling an electrician."
          },
          {
            "french": "Dès que le problème a été réglé, le spectacle a commencé.",
            "english": "As soon as the problem was fixed, the show began."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Keep the aspect of each event consistent: a background activity often uses the imperfect. Two simultaneous activities can both take the imparfait. For a completed event that interrupts one, use the passé composé: Je préparais le repas quand le téléphone a sonné.",
        "examples": [
          {
            "french": "Pendant que je cherchais des lampes, la directrice appelait un électricien.",
            "english": "While I was looking for lamps, the director was calling an electrician."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___ je préparais les billets, Luc réservait la chambre. (simultaneity)",
        "answer": "Pendant que / Tandis que",
        "hint": "Both actions occur at the same time."
      },
      {
        "sentence": "___ la réunion a commencé, la salle était silencieuse. (point in time)",
        "answer": "Quand",
        "hint": "Quand introduces a time reference."
      },
      {
        "sentence": "___ le train est arrivé, nous sommes montés. (immediate sequence)",
        "answer": "Dès que",
        "hint": "Dès que expresses as soon as."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 1,
    "id": "b1-g03",
    "title": "Past-participle agreement with a preceding direct object",
    "description": "Learn past-participle agreement with a preceding direct object with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "With avoir, the past participle generally does not agree with the subject. It agrees with a direct object placed before the participle, including a preceding relative que. With être in ordinary movement and state constructions, agreement follows the subject; pronominal verbs need a more careful object analysis.",
        "examples": [
          {
            "french": "Les photos que nous avons retrouvées sont anciennes.",
            "english": "The photographs that we found are old."
          },
          {
            "french": "Nous avons retrouvé des photos.",
            "english": "We found some photographs."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Do not make the participle agree with a following direct object. In Les lettres qu’elle a écrites, que refers to les lettres, so écrites is feminine plural. In Elle a écrit les lettres, the direct object comes after the verb.",
        "examples": [
          {
            "french": "Les photos que nous avons retrouvées sont anciennes.",
            "english": "The photographs that we found are old."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Les lettres que vous avez ___ sont sur la table. (écrire; feminine plural)",
        "answer": "écrites",
        "hint": "The direct object les lettres appears before the auxiliary."
      },
      {
        "sentence": "Elle a ___ les lettres hier. (écrire; no preceding direct object)",
        "answer": "écrit",
        "hint": "No agreement because object follows the participle."
      },
      {
        "sentence": "Elles sont ___ en retard. (arriver; feminine plural)",
        "answer": "arrivées",
        "hint": "With être, agree with feminine plural subject."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 2,
    "id": "b1-g04",
    "title": "The relative pronoun dont",
    "description": "Learn the relative pronoun dont with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Use dont to replace de + a noun in a relative clause: parler de, avoir besoin de, rêver de. It links two ideas without repeating the noun. Unlike que, dont is not a direct object.",
        "examples": [
          {
            "french": "C’est un métier dont je rêvais.",
            "english": "It is a profession I used to dream of."
          },
          {
            "french": "Voici la formation dont elle a besoin.",
            "english": "Here is the training she needs."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Do not combine dont with another de for the same relationship. Compare le livre que je lis (I read the book) with le livre dont je parle (I talk about the book). The verb parler requires de in this meaning.",
        "examples": [
          {
            "french": "C’est un métier dont je rêvais.",
            "english": "It is a profession I used to dream of."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "C’est le concours ___ elle parle. (parler de)",
        "answer": "dont",
        "hint": "Dont replaces de ce concours."
      },
      {
        "sentence": "Voici le document ___ nous avons besoin. (avoir besoin de)",
        "answer": "dont",
        "hint": "Dont replaces de ce document."
      },
      {
        "sentence": "Le métier ___ il rêve est rare. (rêver de)",
        "answer": "dont",
        "hint": "Dont replaces de ce métier."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 2,
    "id": "b1-g05",
    "title": "Nominal relatives ce qui and ce que",
    "description": "Learn nominal relatives ce qui and ce que with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Use ce qui when the whole idea functions as the subject of the following verb; ce que when it functions as the direct object. These expressions mean what/the thing that, not a specific person.",
        "examples": [
          {
            "french": "Ce qui compte, c’est la précision.",
            "english": "What matters is precision."
          },
          {
            "french": "Expliquez ce que vous avez fait.",
            "english": "Explain what you did."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Ce qui is followed by a verb without a separate subject; ce que is normally followed by a subject. Use ce qu’ before a vowel: Je comprends ce qu’elle propose. In Ce qui m’intéresse, ce qui itself is the subject of intéresse.",
        "examples": [
          {
            "french": "Ce qui compte, c’est la précision.",
            "english": "What matters is precision."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___ me plaît, c’est la possibilité d’apprendre. (subject)",
        "answer": "Ce qui",
        "hint": "What functions as subject of plaît."
      },
      {
        "sentence": "Je ne comprends pas ___ tu proposes. (direct object)",
        "answer": "ce que",
        "hint": "The idea is object of proposes."
      },
      {
        "sentence": "Expliquez-moi ___ vous intéresse. (subject)",
        "answer": "ce qui",
        "hint": "The subject of intéresse is ce qui."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 2,
    "id": "b1-g06",
    "title": "The gerund en + present participle",
    "description": "Learn the gerund en + present participle with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "The gérondif expresses manner, means or simultaneous action when both clauses share the same subject. Form it with en + the nous-present stem ending -ant; common irregular forms are étant, ayant and sachant.",
        "examples": [
          {
            "french": "En observant, nous apprenons.",
            "english": "By observing, we learn."
          },
          {
            "french": "Elle révise en prenant des notes.",
            "english": "She studies while taking notes."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Do not use the gerund if the implied subject changes between the two actions. Remove -ons from nous suivons and add -ant: en suivant. This form stays the same regardless of gender or number.",
        "examples": [
          {
            "french": "En observant, nous apprenons.",
            "english": "By observing, we learn."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Il progresse ___ les conseils du formateur. (suivre; gérondif)",
        "answer": "en suivant",
        "hint": "Use en + present participle."
      },
      {
        "sentence": "Nous gagnons du temps ___ les tâches. (organiser; gérondif)",
        "answer": "en organisant",
        "hint": "Organisant derives from organisons."
      },
      {
        "sentence": "Elle apprend ___ chaque jour. (pratiquer; gérondif)",
        "answer": "en pratiquant",
        "hint": "Same subject performs both actions."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 3,
    "id": "b1-g07",
    "title": "Indirect questions and information requests",
    "description": "Learn indirect questions and information requests with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "After demander, savoir, expliquer or dire, turn direct questions into indirect clauses: je voudrais savoir pourquoi…, dites-moi où… . Use standard statement order in an indirect question, without est-ce que or inversion.",
        "examples": [
          {
            "french": "Je voudrais savoir pourquoi mon dossier est incomplet.",
            "english": "I would like to know why my application is incomplete."
          },
          {
            "french": "Pouvez-vous me dire quand le service ouvre ?",
            "english": "Can you tell me when the office opens?"
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "A dependent indirect question does not keep the direct-question inversion. A direct yes/no question becomes an indirect clause with si: La salle est-elle ouverte ? becomes Je voudrais savoir si la salle est ouverte.",
        "examples": [
          {
            "french": "Je voudrais savoir pourquoi mon dossier est incomplet.",
            "english": "I would like to know why my application is incomplete."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Je voudrais savoir ___ la médiathèque ferme. (time)",
        "answer": "quand",
        "hint": "A dependent indirect question uses normal order."
      },
      {
        "sentence": "Pouvez-vous me dire ___ le guichet se trouve ? (place)",
        "answer": "où",
        "hint": "Où asks for a place."
      },
      {
        "sentence": "Expliquez-moi ___ cette facture est différente. (reason)",
        "answer": "pourquoi",
        "hint": "Pourquoi asks for reason."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 3,
    "id": "b1-g08",
    "title": "Conditional present for advice and tact",
    "description": "Learn conditional present for advice and tact with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Use the conditional present for suggestions, tentative recommendations and polite requests: vous pourriez, il vaudrait mieux, je souhaiterais. For a future event stated as fact, use the future tense instead.",
        "examples": [
          {
            "french": "Vous pourriez noter vos heures de sommeil.",
            "english": "You could note your sleeping hours."
          },
          {
            "french": "Il serait préférable de demander un avis.",
            "english": "It would be preferable to seek advice."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "The conditional softens the recommendation; it does not automatically mean a past event. Compare Vous devez appeler (an obligation) with Vous pourriez appeler (a suggestion). Both can address the same person.",
        "examples": [
          {
            "french": "Vous pourriez noter vos heures de sommeil.",
            "english": "You could note your sleeping hours."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Vous ___ contacter le service directement. (pouvoir; polite advice)",
        "answer": "pourriez",
        "hint": "Conditional softens advice."
      },
      {
        "sentence": "Il ___ mieux reporter la visite. (valoir; conditional)",
        "answer": "vaudrait",
        "hint": "Il vaudrait mieux is a recommendation."
      },
      {
        "sentence": "Je ___ recevoir une confirmation écrite. (souhaiter; polite request)",
        "answer": "souhaiterais",
        "hint": "Conditional expresses a polite wish."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 3,
    "id": "b1-g09",
    "title": "Imperatives with direct and indirect object pronouns",
    "description": "Learn imperatives with direct and indirect object pronouns with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "In affirmative imperatives, pronouns follow the verb with hyphens: envoyez-le-nous. In negative imperatives, they precede the verb: ne nous l’envoyez pas. The order changes between the two constructions.",
        "examples": [
          {
            "french": "Envoyez-le-nous avant vendredi.",
            "english": "Send it to us before Friday."
          },
          {
            "french": "Ne nous le renvoyez pas.",
            "english": "Do not send it to us again."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Use me/te in negative imperatives; moi/toi in affirmative imperatives where appropriate. Compare Donnez-le-moi with Ne me le donnez pas. The object pronouns follow the affirmative imperative and precede the negative imperative.",
        "examples": [
          {
            "french": "Envoyez-le-nous avant vendredi.",
            "english": "Send it to us before Friday."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___-le-moi après la réunion. (envoyer; affirmative vous command)",
        "answer": "Envoyez",
        "hint": "In affirmative commands the pronoun cluster follows."
      },
      {
        "sentence": "Ne ___ le montrez pas. (nous; negative command)",
        "answer": "nous",
        "hint": "Negative commands place pronouns before the verb."
      },
      {
        "sentence": "___-la-lui maintenant. (donner; affirmative vous command)",
        "answer": "Donnez",
        "hint": "Imperative with feminine direct object then indirect object."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 4,
    "id": "b1-g10",
    "title": "Reported statements: dire que, affirmer que, annoncer que",
    "description": "Learn reported statements: dire que, affirmer que, annoncer que with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Use a reporting verb and que to present another speaker’s information. At B1, keep tense choices clear: with a present reporting verb, the embedded event keeps its meaningful tense; when reporting from the past, make the time reference explicit before attempting formal literary backshifting.",
        "examples": [
          {
            "french": "Elle affirme que le cinéma permet de découvrir le monde.",
            "english": "She states that cinema allows us to discover the world."
          },
          {
            "french": "Il a expliqué qu’il était absent la veille.",
            "english": "He explained that he had been absent the previous day."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "A reported assertion uses que, not the question form est-ce que. A reporting verb can show the speaker’s stance: affirmer suggests confidence, and reconnaître often introduces a concession.",
        "examples": [
          {
            "french": "Elle affirme que le cinéma permet de découvrir le monde.",
            "english": "She states that cinema allows us to discover the world."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Elle ___ que le musée ouvre samedi. (affirmer; present)",
        "answer": "affirme",
        "hint": "Reporting a statement with affirme que."
      },
      {
        "sentence": "Il ___ que le cours était annulé. (expliquer; passé composé)",
        "answer": "a expliqué",
        "hint": "A past reporting event uses passé composé."
      },
      {
        "sentence": "Le journal ___ que le festival revient. (annoncer; present)",
        "answer": "annonce",
        "hint": "The journal reports that event."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 4,
    "id": "b1-g11",
    "title": "Building an opinion: cause, consequence and concession",
    "description": "Learn building an opinion: cause, consequence and concession with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Use parce que/puisque for reasons, donc/par conséquent for consequences, and pourtant/cependant for contrasts. These do not all signal the same logical relation.",
        "examples": [
          {
            "french": "Je lis plusieurs avis parce que certains sont exagérés.",
            "english": "I read several reviews because some are exaggerated."
          },
          {
            "french": "Cette source est utile; cependant, elle ne suffit pas.",
            "english": "This source is useful; however, it is not sufficient."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Do not use donc to introduce a cause; it marks a conclusion or consequence. Parce que introduces a reason. Puisque also gives a reason but presents it as already known or evident. Cependant and pourtant both introduce contrast, with pourtant often signalling a surprise.",
        "examples": [
          {
            "french": "Je lis plusieurs avis parce que certains sont exagérés.",
            "english": "I read several reviews because some are exaggerated."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Le lieu est fermé; ___, la réunion est reportée. (consequence)",
        "answer": "donc / par conséquent / alors",
        "hint": "Donc expresses the consequence."
      },
      {
        "sentence": "Je respecte cet avis; ___, je ne suis pas d’accord. (contrast)",
        "answer": "cependant / pourtant / néanmoins",
        "hint": "Cependant expresses contrast."
      },
      {
        "sentence": "Le projet progresse ___ chacun participe. (reason)",
        "answer": "parce que / puisque / car",
        "hint": "Parce que introduces a reason."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 4,
    "id": "b1-g12",
    "title": "Present subjunctive after necessity and wishes",
    "description": "Learn present subjunctive after necessity and wishes with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "After il faut que, vouloir que and souhaiter que, French usually uses the subjunctive in the dependent clause. The subjunctive follows the trigger; not every occurrence of que requires it. At B1, practise frequent present forms before exploring complex contrasts.",
        "examples": [
          {
            "french": "Il faut que les salles restent accessibles.",
            "english": "The rooms must remain accessible."
          },
          {
            "french": "Nous souhaitons que la mairie réponde rapidement.",
            "english": "We want the town hall to reply quickly."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "The infinitive is preferable when the same subject controls both verbs: je veux partir. Use Je souhaite partir for your own wish and Je souhaite qu’elle parte for a wish about someone else.",
        "examples": [
          {
            "french": "Il faut que les salles restent accessibles.",
            "english": "The rooms must remain accessible."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Il faut que tu ___ à l’heure. (être; subjunctive)",
        "answer": "sois",
        "hint": "Il faut que triggers subjunctive."
      },
      {
        "sentence": "Nous souhaitons qu’il ___ venir. (pouvoir; subjunctive)",
        "answer": "puisse",
        "hint": "Wish clause takes puisse."
      },
      {
        "sentence": "Je veux que vous ___ le dossier. (finir; subjunctive)",
        "answer": "finissiez",
        "hint": "Vous subjunctive of finir is finissiez."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 5,
    "id": "b1-g13",
    "title": "Hypothetical situations: si + imperfect, conditional present",
    "description": "Learn hypothetical situations: si + imperfect, conditional present with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "To imagine an unreal or uncertain present situation, use si + imperfect in the condition and the conditional present for the result: si la rue avait plus d’arbres, les passants trouveraient de l’ombre. Never put a conditional directly after si in this pattern.",
        "examples": [
          {
            "french": "Si la rue avait des arbres, elle serait plus agréable.",
            "english": "If the street had trees, it would be more pleasant."
          },
          {
            "french": "Nous participerions si nous avions le temps.",
            "english": "We would participate if we had time."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Contrast with real conditions: si + present, future or present in the result. If the situation is realistically possible, use the present after si: Si nous avons le temps, nous viendrons. Si nous avions le temps, nous viendrions presents it as hypothetical.",
        "examples": [
          {
            "french": "Si la rue avait des arbres, elle serait plus agréable.",
            "english": "If the street had trees, it would be more pleasant."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Si nous ___ plus de temps, nous construirions une terrasse. (avoir; hypothesis)",
        "answer": "avions",
        "hint": "Si + imperfect + conditional."
      },
      {
        "sentence": "Si l’équipe avait un budget, elle ___ le jardin. (agrandir; conditional)",
        "answer": "agrandirait",
        "hint": "Conditional presents hypothetical result."
      },
      {
        "sentence": "Je ___ participer si j’étais libre. (pouvoir; conditional)",
        "answer": "pourrais",
        "hint": "Present hypothetical consequence."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 5,
    "id": "b1-g14",
    "title": "Passive voice with être and past participle",
    "description": "Learn passive voice with être and past participle with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "The passive is formed with être + past participle agreeing with the subject. It is common in notices when the action is more important than its actor. Distinguish an action passive from an adjective describing a state.",
        "examples": [
          {
            "french": "Les vélos seront réparés ici.",
            "english": "Bicycles will be repaired here."
          },
          {
            "french": "La séance a été organisée par des bénévoles.",
            "english": "The session was organized by volunteers."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Use the appropriate tense of être and agree the participle with the subject. The verb être carries the tense: les lettres sont envoyées (present), seront envoyées (future), ont été envoyées (compound past).",
        "examples": [
          {
            "french": "Les vélos seront réparés ici.",
            "english": "Bicycles will be repaired here."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Les invitations ___ envoyées demain. (future passive)",
        "answer": "seront",
        "hint": "Future être + participle."
      },
      {
        "sentence": "Les photos ont été ___ par un professionnel. (prendre; feminine plural)",
        "answer": "prises",
        "hint": "Agreement of participle with feminine plural subject."
      },
      {
        "sentence": "La salle ___ nettoyée tous les soirs. (present passive)",
        "answer": "est",
        "hint": "Present passive uses est + participle."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 5,
    "id": "b1-g15",
    "title": "Expressing purpose: pour que + subjunctive",
    "description": "Learn expressing purpose: pour que + subjunctive with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Pour que and afin que introduce a desired result with a different subject and normally take the subjunctive. Use pour + infinitive when the subject remains the same. The purpose is not guaranteed to happen.",
        "examples": [
          {
            "french": "Nous préparons deux horaires pour que chacun puisse participer.",
            "english": "We are planning two time slots so that everyone can participate."
          },
          {
            "french": "Je viens pour aider.",
            "english": "I am coming to help."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Avoid *pour que chacun peut*; the dependent verb must be subjunctive. Compare J’appelle pour prévenir (I call and I give notice) with J’appelle pour que vous soyez informés (I call so that you are informed).",
        "examples": [
          {
            "french": "Nous préparons deux horaires pour que chacun puisse participer.",
            "english": "We are planning two time slots so that everyone can participate."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Nous affichons une carte pour que tous ___ le chemin. (comprendre; subjunctive)",
        "answer": "comprennent",
        "hint": "Pour que requires subjunctive."
      },
      {
        "sentence": "Elle explique la règle afin que vous ___ agir. (pouvoir; subjunctive)",
        "answer": "puissiez",
        "hint": "Afin que triggers subjunctive."
      },
      {
        "sentence": "Je reste après la réunion pour ___ une question. (poser)",
        "answer": "poser",
        "hint": "Same subject: pour + infinitive."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 6,
    "id": "b1-g16",
    "title": "Duration in time: depuis, pendant, il y a, ça fait… que",
    "description": "Learn duration in time: depuis, pendant, il y a, ça fait… que with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Depuis connects an action beginning in the past with a situation still true. Pendant marks a bounded duration; il y a locates an event in the past. Ça fait … que often expresses ongoing duration in everyday French.",
        "examples": [
          {
            "french": "Je vis ici depuis six mois.",
            "english": "I have lived here for six months."
          },
          {
            "french": "Il y a trois semaines, j’ai commencé un cours.",
            "english": "Three weeks ago I began a course."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Do not translate English have lived with a compound past automatically when the French situation continues. Compare Je vis ici depuis trois ans (still true), J’ai vécu ici pendant trois ans (completed period), and Je suis arrivé il y a trois ans (date relative to now).",
        "examples": [
          {
            "french": "Je vis ici depuis six mois.",
            "english": "I have lived here for six months."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Je travaille ici ___ trois mois et j’y travaille encore. (duration)",
        "answer": "depuis",
        "hint": "Continuing action uses depuis."
      },
      {
        "sentence": "Elle est venue ___ deux jours. (time ago)",
        "answer": "il y a",
        "hint": "Il y a locates an event in the past."
      },
      {
        "sentence": "Nous sommes restés à Lille ___ quatre jours. (bounded duration)",
        "answer": "pendant",
        "hint": "Pendant marks total period."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 6,
    "id": "b1-g17",
    "title": "Before and after: avant de, après avoir/être + participle",
    "description": "Learn before and after: avant de, après avoir/être + participle with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Use avant de + infinitive for an action before another when the subject is shared. For a completed earlier action with the same subject, use après avoir or après être + past participle. Agreement follows the auxiliary and verb.",
        "examples": [
          {
            "french": "Après avoir raté le train, nous avons appelé un agent.",
            "english": "After missing the train, we called an employee."
          },
          {
            "french": "Avant de partir, vérifiez l’horaire.",
            "english": "Before leaving, check the timetable."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Do not say *après de partir*; use après + perfect infinitive or après + a noun. Use Après avoir lu le message with avoir and Après être arrivées with être. In the second example the plural feminine subject controls agreement.",
        "examples": [
          {
            "french": "Après avoir raté le train, nous avons appelé un agent.",
            "english": "After missing the train, we called an employee."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "___ avoir terminé l’entretien, nous avons déjeuné. (after)",
        "answer": "Après",
        "hint": "Après avoir + participle."
      },
      {
        "sentence": "___ de répondre, relisez le message. (before)",
        "answer": "Avant",
        "hint": "Avant de + infinitive."
      },
      {
        "sentence": "___ être arrivées, elles ont appelé. (after)",
        "answer": "Après",
        "hint": "After a completed arrival: après être arrivées."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 6,
    "id": "b1-g18",
    "title": "Order of two object pronouns",
    "description": "Learn order of two object pronouns with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "With two pronouns before a finite verb, the order depends on person: me/te/nous/vous before le/la/les, but le/la/les before lui/leur. In affirmative imperatives, the order and pronoun forms change.",
        "examples": [
          {
            "french": "Je le lui ai expliqué.",
            "english": "I explained it to him/her."
          },
          {
            "french": "Elle nous l’a donné.",
            "english": "She gave it to us."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Avoid placing lui before le in this declarative construction. Compare Je te le donne (te before le) and Je le leur donne (le before leur). In negation, put ne before both pronouns: Je ne le leur donne pas.",
        "examples": [
          {
            "french": "Je le lui ai expliqué.",
            "english": "I explained it to him/her."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "La procédure ? Le responsable ___’a expliquée à Clara. (use the feminine direct object pronoun)",
        "answer": "l",
        "hint": "Direct object pronoun before auxiliary."
      },
      {
        "sentence": "Je ___ lui ai donné. (it; le)",
        "answer": "le",
        "hint": "Le precedes lui."
      },
      {
        "sentence": "Elles ___ ont parlé de ce projet. (to us)",
        "answer": "nous",
        "hint": "Nous is placed before ont."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 7,
    "id": "b1-g19",
    "title": "Conditional past to imagine a different outcome",
    "description": "Learn conditional past to imagine a different outcome with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Use the conditional past (conditional of avoir/être + past participle) to express something that could or should have happened but did not. Often it comments on regrets or missed possibilities.",
        "examples": [
          {
            "french": "Nous aurions pu proposer des ateliers.",
            "english": "We could have offered workshops."
          },
          {
            "french": "Elle serait venue si elle avait eu le temps.",
            "english": "She would have come if she had had time."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Do not confuse present conditional je pourrais with past conditional j’aurais pu. Combine si + plus-que-parfait with the conditional past to imagine a different result: Si nous avions réservé plus tôt, nous aurions trouvé une place.",
        "examples": [
          {
            "french": "Nous aurions pu proposer des ateliers.",
            "english": "We could have offered workshops."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Nous ___ dû prévoir une autre salle. (avoir; conditional past, nous)",
        "answer": "aurions",
        "hint": "Aurions + dû expresses regret."
      },
      {
        "sentence": "Elle ___ venue si elle avait pu. (être; conditional past)",
        "answer": "serait",
        "hint": "Auxiliary être in the conditional past."
      },
      {
        "sentence": "Vous ___ pu prévenir les invités. (pouvoir; conditional past)",
        "answer": "auriez",
        "hint": "Conditional of avoir + pu."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 7,
    "id": "b1-g20",
    "title": "Subjunctive after requests and judgement",
    "description": "Learn subjunctive after requests and judgement with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "After demander que, souhaiter que and il faut que, use the present subjunctive for an intended or required action. It expresses an attitude toward an event rather than simply reporting an established fact.",
        "examples": [
          {
            "french": "Elle propose que l’on garde le parking.",
            "english": "She suggests keeping the car park."
          },
          {
            "french": "Il faut que chacun puisse participer.",
            "english": "Everyone must be able to participate."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "The construction proposer de + infinitive is used when the subject is the same. Compare Elle dit que vous relisez le texte (she says you are doing it) with Elle demande que vous le relisiez (she asks you to do it).",
        "examples": [
          {
            "french": "Elle propose que l’on garde le parking.",
            "english": "She suggests keeping the car park."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Il faut que nous ___ un choix aujourd’hui. (faire; subjunctive)",
        "answer": "fassions",
        "hint": "Nous subjunctive of faire."
      },
      {
        "sentence": "Elle propose que vous ___ le texte. (relire; subjunctive)",
        "answer": "relisiez",
        "hint": "Present subjunctive nous/vous forms."
      },
      {
        "sentence": "Nous demandons qu’ils ___ plus tôt. (venir; subjunctive)",
        "answer": "viennent",
        "hint": "Ils subjunctive of venir."
      }
    ]
  },
  {
    "level": "B1",
    "unit": 7,
    "id": "b1-g21",
    "title": "Restriction ne…que and argumentative synthesis",
    "description": "Learn restriction ne…que and argumentative synthesis with English explanations, contextual French examples and corrective feedback.",
    "icon": "📖",
    "color": "#0F766E",
    "sections": [
      {
        "title": "Meaning and usage",
        "explanation": "Ne…que means only, not a negative no/none; put que immediately before the restricted element. Use careful summary markers (d’un côté/d’un autre, en somme) to explain different positions rather than simply declaring a winner.",
        "examples": [
          {
            "french": "Le groupe n’a organisé qu’une collecte.",
            "english": "The group has organised only one collection."
          },
          {
            "french": "En somme, les habitants partagent le même objectif.",
            "english": "In short, the residents share the same objective."
          }
        ]
      },
      {
        "title": "Common difficulty and correction",
        "explanation": "Ne…que is a restriction; do not treat it like ne…pas. Compare Nous n’avons invité que les voisins (the guests were only the neighbours) with Nous n’avons invité personne (there were no guests).",
        "examples": [
          {
            "french": "Le groupe n’a organisé qu’une collecte.",
            "english": "The group has organised only one collection."
          }
        ]
      }
    ],
    "exercises": [
      {
        "sentence": "Il n’a lu ___ trois pages. (only)",
        "answer": "que",
        "hint": "Ne…que is a restriction."
      },
      {
        "sentence": "Elle n’a invité ___ ses collègues. (only)",
        "answer": "que",
        "hint": "Que precedes restricted object."
      },
      {
        "sentence": "___, les deux propositions ont des avantages. (in short)",
        "answer": "En somme / En bref / En résumé",
        "hint": "En somme introduces a synthesis."
      }
    ]
  }
];
