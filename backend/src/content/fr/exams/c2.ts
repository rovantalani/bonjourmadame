import type { UnitExam } from '../../../types/exams';

export const unitExamsC2: UnitExam[] = [
  {
    "level": "C2",
    "unit": 1,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-c2-u01-source1-q1",
        "sourceStepId": "c2-reading-c2-r01",
        "context": "Une agence annonce une réduction de 40 % des délais de traitement. Un collectif d’usagers découvre que le calcul ne concerne que les demandes complètes déposées en ligne et exclut celles qui ont nécessité un rendez-vous. La direction soutient que la comparaison reste valable puisque la méthode est identique à celle de l’année précédente. Le collectif ne conteste pas l’évolution observée dans cette catégorie ; il refuse que le résultat soit présenté comme celui du service entier. L’agence accepte de modifier le titre du communiqué, mais propose de conserver le même graphique. Les usagers réclament une légende qui indique explicitement les dossiers exclus. Le problème n’est pas le chiffre, mais la population à laquelle on prétend l’appliquer.",
        "prompt": "Un communiqué trop assuré. What does the 40% improvement actually describe?",
        "options": [
          "Processing time for every kind of request",
          "Processing time for complete online applications",
          "The share of users satisfied with the service"
        ],
        "answers": [
          "Processing time for complete online applications"
        ],
        "explanation": "The denominator excludes other application channels."
      },
      {
        "id": "fr-c2-u01-source1-q2",
        "sourceStepId": "c2-reading-c2-r01",
        "context": "Une agence annonce une réduction de 40 % des délais de traitement. Un collectif d’usagers découvre que le calcul ne concerne que les demandes complètes déposées en ligne et exclut celles qui ont nécessité un rendez-vous. La direction soutient que la comparaison reste valable puisque la méthode est identique à celle de l’année précédente. Le collectif ne conteste pas l’évolution observée dans cette catégorie ; il refuse que le résultat soit présenté comme celui du service entier. L’agence accepte de modifier le titre du communiqué, mais propose de conserver le même graphique. Les usagers réclament une légende qui indique explicitement les dossiers exclus. Le problème n’est pas le chiffre, mais la population à laquelle on prétend l’appliquer.",
        "prompt": "Un communiqué trop assuré. Which part of the collective’s criticism is most precise?",
        "options": [
          "The headline overgeneralises a valid subgroup result",
          "Online applications are necessarily unreliable",
          "The agency must withdraw all measured data"
        ],
        "answers": [
          "The headline overgeneralises a valid subgroup result"
        ],
        "explanation": "The collective challenges the generalisation, not the subgroup result."
      },
      {
        "id": "fr-c2-u01-source1-q3",
        "sourceStepId": "c2-reading-c2-r01",
        "context": "Une agence annonce une réduction de 40 % des délais de traitement. Un collectif d’usagers découvre que le calcul ne concerne que les demandes complètes déposées en ligne et exclut celles qui ont nécessité un rendez-vous. La direction soutient que la comparaison reste valable puisque la méthode est identique à celle de l’année précédente. Le collectif ne conteste pas l’évolution observée dans cette catégorie ; il refuse que le résultat soit présenté comme celui du service entier. L’agence accepte de modifier le titre du communiqué, mais propose de conserver le même graphique. Les usagers réclament une légende qui indique explicitement les dossiers exclus. Le problème n’est pas le chiffre, mais la population à laquelle on prétend l’appliquer.",
        "prompt": "Un communiqué trop assuré. Why is keeping the unchanged graphic insufficient?",
        "options": [
          "A graph can never communicate administrative performance",
          "Its exclusions remain invisible without an explicit legend",
          "The original result was mathematically impossible"
        ],
        "answers": [
          "Its exclusions remain invisible without an explicit legend"
        ],
        "explanation": "The audience needs to know which cases were excluded."
      },
      {
        "id": "fr-c2-u01-source1-q4",
        "sourceStepId": "c2-reading-c2-r01",
        "context": "Une agence annonce une réduction de 40 % des délais de traitement. Un collectif d’usagers découvre que le calcul ne concerne que les demandes complètes déposées en ligne et exclut celles qui ont nécessité un rendez-vous. La direction soutient que la comparaison reste valable puisque la méthode est identique à celle de l’année précédente. Le collectif ne conteste pas l’évolution observée dans cette catégorie ; il refuse que le résultat soit présenté comme celui du service entier. L’agence accepte de modifier le titre du communiqué, mais propose de conserver le même graphique. Les usagers réclament une légende qui indique explicitement les dossiers exclus. Le problème n’est pas le chiffre, mais la population à laquelle on prétend l’appliquer.",
        "prompt": "Un communiqué trop assuré. What stance does the collective take toward the measured improvement?",
        "options": [
          "Unreserved celebration",
          "Categorical denial",
          "Qualified acceptance"
        ],
        "answers": [
          "Qualified acceptance"
        ],
        "explanation": "It accepts the within-category finding but rejects a wider claim."
      },
      {
        "id": "fr-c2-u01-source2-q1",
        "sourceStepId": "c2-reading-c2-r02",
        "context": "Un comité universitaire écrit que sa nouvelle politique a été adoptée à l’unanimité. Le procès-verbal montre qu’aucun membre n’a voté contre, mais que deux personnes se sont abstenues après avoir dénoncé l’absence de procédure d’appel. La présidence affirme qu’une abstention n’est pas une opposition. Une représentante étudiante répond que l’absence de vote négatif ne prouve pas un accord de fond. Le comité publie ensuite le décompte des voix, tout en conservant sur son site la formule « soutien sans réserve ». Une membre suggère d’expliquer les abstentions ; un autre redoute que la précision affaiblisse la confiance du public. La représentante insiste : celle-ci exige une description fidèle des désaccords, non un consensus décoratif.",
        "prompt": "An apparently unanimous committee. What is the decisive distinction in the minutes?",
        "options": [
          "Procedural validity versus secret voting",
          "Two negative votes versus one abstention",
          "No negative votes versus full agreement"
        ],
        "answers": [
          "No negative votes versus full agreement"
        ],
        "explanation": "Abstaining members did not endorse the policy."
      },
      {
        "id": "fr-c2-u01-source2-q2",
        "sourceStepId": "c2-reading-c2-r02",
        "context": "Un comité universitaire écrit que sa nouvelle politique a été adoptée à l’unanimité. Le procès-verbal montre qu’aucun membre n’a voté contre, mais que deux personnes se sont abstenues après avoir dénoncé l’absence de procédure d’appel. La présidence affirme qu’une abstention n’est pas une opposition. Une représentante étudiante répond que l’absence de vote négatif ne prouve pas un accord de fond. Le comité publie ensuite le décompte des voix, tout en conservant sur son site la formule « soutien sans réserve ». Une membre suggère d’expliquer les abstentions ; un autre redoute que la précision affaiblisse la confiance du public. La représentante insiste : celle-ci exige une description fidèle des désaccords, non un consensus décoratif.",
        "prompt": "An apparently unanimous committee. Which phrase most clearly overstates the evidence?",
        "options": [
          "Unqualified support",
          "Appeal process",
          "Vote tally"
        ],
        "answers": [
          "Unqualified support"
        ],
        "explanation": "The public slogan suppresses qualified disagreement."
      },
      {
        "id": "fr-c2-u01-source2-q3",
        "sourceStepId": "c2-reading-c2-r02",
        "context": "Un comité universitaire écrit que sa nouvelle politique a été adoptée à l’unanimité. Le procès-verbal montre qu’aucun membre n’a voté contre, mais que deux personnes se sont abstenues après avoir dénoncé l’absence de procédure d’appel. La présidence affirme qu’une abstention n’est pas une opposition. Une représentante étudiante répond que l’absence de vote négatif ne prouve pas un accord de fond. Le comité publie ensuite le décompte des voix, tout en conservant sur son site la formule « soutien sans réserve ». Une membre suggère d’expliquer les abstentions ; un autre redoute que la précision affaiblisse la confiance du public. La représentante insiste : celle-ci exige une description fidèle des désaccords, non un consensus décoratif.",
        "prompt": "An apparently unanimous committee. Why does the student representative favour mentioning abstentions?",
        "options": [
          "To accuse the chair of altering the tally",
          "To force a second vote on every policy",
          "To represent the scope of consent accurately"
        ],
        "answers": [
          "To represent the scope of consent accurately"
        ],
        "explanation": "The representative wants the public account to match the recorded reservations."
      },
      {
        "id": "fr-c2-u01-source2-q4",
        "sourceStepId": "c2-reading-c2-r02",
        "context": "Un comité universitaire écrit que sa nouvelle politique a été adoptée à l’unanimité. Le procès-verbal montre qu’aucun membre n’a voté contre, mais que deux personnes se sont abstenues après avoir dénoncé l’absence de procédure d’appel. La présidence affirme qu’une abstention n’est pas une opposition. Une représentante étudiante répond que l’absence de vote négatif ne prouve pas un accord de fond. Le comité publie ensuite le décompte des voix, tout en conservant sur son site la formule « soutien sans réserve ». Une membre suggère d’expliquer les abstentions ; un autre redoute que la précision affaiblisse la confiance du public. La représentante insiste : celle-ci exige une description fidèle des désaccords, non un consensus décoratif.",
        "prompt": "An apparently unanimous committee. What was the abstaining members’ substantive concern?",
        "options": [
          "The number of students on the committee",
          "The date of publication of the minutes",
          "The absence of an appeal process"
        ],
        "answers": [
          "The absence of an appeal process"
        ],
        "explanation": "They objected to the missing route for challenge."
      },
      {
        "id": "fr-c2-u01-language-q01",
        "sourceStepId": "c2-grammar-c2-g01",
        "prompt": "Complete the concession: « ___ la mesure soit imparfaite, elle reste nécessaire. »",
        "options": [
          "Encore que",
          "Encore parce que",
          "Quand"
        ],
        "answers": [
          "Encore que"
        ],
        "explanation": "Encore que introduces a reservation and triggers subjunctive."
      },
      {
        "id": "fr-c2-u01-language-q02",
        "sourceStepId": "c2-grammar-c2-g02",
        "prompt": "In « Nous maintenons cette enquête, quitte à déplaire », what is accepted?",
        "options": [
          "The risk of displeasing others",
          "The duty to stop investigating",
          "The certainty of pleasing everyone"
        ],
        "answers": [
          "The risk of displeasing others"
        ],
        "explanation": "Quitte à names a possible cost accepted by the actor."
      },
      {
        "id": "fr-c2-u01-language-q03",
        "sourceStepId": "c2-grammar-c2-g03",
        "prompt": "Complete the restriction: « Le rapport sera publié sous ___ d’un contrôle externe. »",
        "answers": [
          "réserve"
        ],
        "explanation": "Sous réserve de makes publication conditional on an identified check."
      },
      {
        "id": "fr-c2-u01-language-q04",
        "sourceStepId": "c2-grammar-c2-g01",
        "prompt": "« La ministre aurait validé le texte » in a news report most directly signals what?",
        "options": [
          "A command to the minister",
          "A reported but unconfirmed assertion",
          "A completed hypothetical consequence after si"
        ],
        "answers": [
          "A reported but unconfirmed assertion"
        ],
        "explanation": "The journalistic conditional attributes information without establishing it."
      },
      {
        "id": "fr-c2-u01-language-q05",
        "sourceStepId": "c2-grammar-c2-g02",
        "prompt": "Choose the proper source frame: « ___ la direction, les objectifs sont atteints. »",
        "options": [
          "Selon",
          "Depuis",
          "Sans"
        ],
        "answers": [
          "Selon"
        ],
        "explanation": "Selon names the source of the assertion."
      },
      {
        "id": "fr-c2-u01-language-q06",
        "sourceStepId": "c2-grammar-c2-g03",
        "prompt": "Complete the attribution: « À en ___ le porte-parole, aucun recours n’est nécessaire. »",
        "answers": [
          "croire"
        ],
        "explanation": "À en croire reports a source’s position with possible distance."
      },
      {
        "id": "fr-c2-u01-language-q07",
        "sourceStepId": "c2-grammar-c2-g01",
        "prompt": "Which reformulation isolates the METHOD as the target of criticism?",
        "options": [
          "La méthode aurait contesté le témoin.",
          "C’est la méthode qui est contestée.",
          "C’est le témoin qui est contesté."
        ],
        "answers": [
          "C’est la méthode qui est contestée."
        ],
        "explanation": "The cleft selects the grammatical subject being challenged."
      },
      {
        "id": "fr-c2-u01-language-q08",
        "sourceStepId": "c2-grammar-c2-g02",
        "prompt": "Complete the object-cleft: « Ce sont ces pièces ___ les experts ont demandées. »",
        "answers": [
          "que"
        ],
        "explanation": "The relative is the object of ont demandées."
      },
      {
        "id": "fr-c2-u01-language-q09",
        "sourceStepId": "c2-grammar-c2-g03",
        "prompt": "Identify the rhetorical technique in « La réforme est, paraît-il, parfaite » when paired with contrary evidence.",
        "options": [
          "Literal certification",
          "Irony",
          "Causal proof"
        ],
        "answers": [
          "Irony"
        ],
        "explanation": "The contrast between praise and evidence yields ironic distance."
      },
      {
        "id": "fr-c2-u01-language-q10",
        "sourceStepId": "c2-grammar-c2-g01",
        "prompt": "Complete the dislocation: « Cette nuance, nous devons ___ préserver. »",
        "answers": [
          "la"
        ],
        "explanation": "The feminine direct-object pronoun resumes cette nuance."
      }
    ]
  },
  {
    "level": "C2",
    "unit": 2,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-c2-u02-source1-q1",
        "sourceStepId": "c2-reading-c2-r05",
        "context": "Un article rapporte qu’un élu municipal a promis de « réexaminer » un projet de logement contesté. Le titre traduit annonce qu’il « reviendra sur sa décision ». L’interprète explique que la formule initiale signalait un nouvel examen, non un résultat déjà arrêté. Un journaliste réplique que le titre ne faisait que rendre l’implication plus claire. L’interprète rejette cette justification : on ne peut transformer une possibilité incertaine en engagement public. Le journal publie une rectification, sans effacer le désaccord de fond sur le projet. Il met à disposition l’enregistrement et les mots d’origine, afin que les lecteurs puissent comparer la formulation effectivement prononcée à celle du titre.",
        "prompt": "The misleading translated headline. What did the translated headline wrongly turn into a commitment?",
        "options": [
          "A promise to fund the plan",
          "A promise to reconsider",
          "A promise to reverse the decision"
        ],
        "answers": [
          "A promise to reconsider"
        ],
        "explanation": "“Look again” signals review, not reversal."
      },
      {
        "id": "fr-c2-u02-source1-q2",
        "sourceStepId": "c2-reading-c2-r05",
        "context": "Un article rapporte qu’un élu municipal a promis de « réexaminer » un projet de logement contesté. Le titre traduit annonce qu’il « reviendra sur sa décision ». L’interprète explique que la formule initiale signalait un nouvel examen, non un résultat déjà arrêté. Un journaliste réplique que le titre ne faisait que rendre l’implication plus claire. L’interprète rejette cette justification : on ne peut transformer une possibilité incertaine en engagement public. Le journal publie une rectification, sans effacer le désaccord de fond sur le projet. Il met à disposition l’enregistrement et les mots d’origine, afin que les lecteurs puissent comparer la formulation effectivement prononcée à celle du titre.",
        "prompt": "The misleading translated headline. Why does the interpreter reject the journalist’s defence?",
        "options": [
          "It fails to quote enough housing statistics",
          "It upgrades an uncertain implication into a definite commitment",
          "It describes the town without naming it"
        ],
        "answers": [
          "It upgrades an uncertain implication into a definite commitment"
        ],
        "explanation": "The meaning was strengthened beyond the speaker’s statement."
      },
      {
        "id": "fr-c2-u02-source1-q3",
        "sourceStepId": "c2-reading-c2-r05",
        "context": "Un article rapporte qu’un élu municipal a promis de « réexaminer » un projet de logement contesté. Le titre traduit annonce qu’il « reviendra sur sa décision ». L’interprète explique que la formule initiale signalait un nouvel examen, non un résultat déjà arrêté. Un journaliste réplique que le titre ne faisait que rendre l’implication plus claire. L’interprète rejette cette justification : on ne peut transformer une possibilité incertaine en engagement public. Le journal publie une rectification, sans effacer le désaccord de fond sur le projet. Il met à disposition l’enregistrement et les mots d’origine, afin que les lecteurs puissent comparer la formulation effectivement prononcée à celle du titre.",
        "prompt": "The misleading translated headline. What does the correction preserve?",
        "options": [
          "The claim that reversal was promised",
          "A ban on translated headlines",
          "The original disagreement about the housing plan"
        ],
        "answers": [
          "The original disagreement about the housing plan"
        ],
        "explanation": "Correction changes attribution, not the underlying policy dispute."
      },
      {
        "id": "fr-c2-u02-source1-q4",
        "sourceStepId": "c2-reading-c2-r05",
        "context": "Un article rapporte qu’un élu municipal a promis de « réexaminer » un projet de logement contesté. Le titre traduit annonce qu’il « reviendra sur sa décision ». L’interprète explique que la formule initiale signalait un nouvel examen, non un résultat déjà arrêté. Un journaliste réplique que le titre ne faisait que rendre l’implication plus claire. L’interprète rejette cette justification : on ne peut transformer une possibilité incertaine en engagement public. Le journal publie une rectification, sans effacer le désaccord de fond sur le projet. Il met à disposition l’enregistrement et les mots d’origine, afin que les lecteurs puissent comparer la formulation effectivement prononcée à celle du titre.",
        "prompt": "The misleading translated headline. What evidence can readers check?",
        "options": [
          "The recording and original wording",
          "The council’s future vote",
          "A confidential translation manual"
        ],
        "answers": [
          "The recording and original wording"
        ],
        "explanation": "The article makes the source language available for comparison."
      },
      {
        "id": "fr-c2-u02-source2-q1",
        "sourceStepId": "c2-reading-c2-r06",
        "context": "Pour un documentaire, une sous-titreuse choisit une expression suggérant une résignation amusée ; une autre préfère une tournure évoquant une critique ouverte. Les deux ont entendu la même réplique. Le réalisateur remarque que la personne sourit avant une longue pause, mais la scène suivante révèle une perte matérielle causée par la politique évoquée. L’équipe reconnaît qu’aucun des deux sous-titres ne restitue complètement cette attitude mêlée. Elle retient une formule moins catégorique et laisse entendre le silence. Un spectateur pourra y percevoir de l’espoir, un autre une esquive. Les notes de production expliquent les solutions écartées et les raisons de ce choix, au lieu de présenter la traduction comme une évidence.",
        "prompt": "The two subtitles. What makes the speaker’s attitude difficult to render?",
        "options": [
          "The subtitle must reproduce every syllable",
          "The smile and later context support mixed interpretations",
          "The speaker uses no words at all"
        ],
        "answers": [
          "The smile and later context support mixed interpretations"
        ],
        "explanation": "The attitude is not reducible to amusement or criticism."
      },
      {
        "id": "fr-c2-u02-source2-q2",
        "sourceStepId": "c2-reading-c2-r06",
        "context": "Pour un documentaire, une sous-titreuse choisit une expression suggérant une résignation amusée ; une autre préfère une tournure évoquant une critique ouverte. Les deux ont entendu la même réplique. Le réalisateur remarque que la personne sourit avant une longue pause, mais la scène suivante révèle une perte matérielle causée par la politique évoquée. L’équipe reconnaît qu’aucun des deux sous-titres ne restitue complètement cette attitude mêlée. Elle retient une formule moins catégorique et laisse entendre le silence. Un spectateur pourra y percevoir de l’espoir, un autre une esquive. Les notes de production expliquent les solutions écartées et les raisons de ce choix, au lieu de présenter la traduction comme une évidence.",
        "prompt": "The two subtitles. Why does the team retain the audible pause?",
        "options": [
          "It proves the speaker is lying",
          "It helps preserve unresolved nuance",
          "It makes subtitles unnecessary"
        ],
        "answers": [
          "It helps preserve unresolved nuance"
        ],
        "explanation": "The pause supports an interpretation that words alone cannot fix."
      },
      {
        "id": "fr-c2-u02-source2-q3",
        "sourceStepId": "c2-reading-c2-r06",
        "context": "Pour un documentaire, une sous-titreuse choisit une expression suggérant une résignation amusée ; une autre préfère une tournure évoquant une critique ouverte. Les deux ont entendu la même réplique. Le réalisateur remarque que la personne sourit avant une longue pause, mais la scène suivante révèle une perte matérielle causée par la politique évoquée. L’équipe reconnaît qu’aucun des deux sous-titres ne restitue complètement cette attitude mêlée. Elle retient une formule moins catégorique et laisse entendre le silence. Un spectateur pourra y percevoir de l’espoir, un autre une esquive. Les notes de production expliquent les solutions écartées et les raisons de ce choix, au lieu de présenter la traduction comme une évidence.",
        "prompt": "The two subtitles. What does the team avoid with the less emphatic sentence?",
        "options": [
          "A premature choice between competing readings",
          "All involvement in the documentary’s editing",
          "Any reference to the policy"
        ],
        "answers": [
          "A premature choice between competing readings"
        ],
        "explanation": "The less emphatic version refuses to decide a nuance prematurely."
      },
      {
        "id": "fr-c2-u02-source2-q4",
        "sourceStepId": "c2-reading-c2-r06",
        "context": "Pour un documentaire, une sous-titreuse choisit une expression suggérant une résignation amusée ; une autre préfère une tournure évoquant une critique ouverte. Les deux ont entendu la même réplique. Le réalisateur remarque que la personne sourit avant une longue pause, mais la scène suivante révèle une perte matérielle causée par la politique évoquée. L’équipe reconnaît qu’aucun des deux sous-titres ne restitue complètement cette attitude mêlée. Elle retient une formule moins catégorique et laisse entendre le silence. Un spectateur pourra y percevoir de l’espoir, un autre une esquive. Les notes de production expliquent les solutions écartées et les raisons de ce choix, au lieu de présenter la traduction comme une évidence.",
        "prompt": "The two subtitles. What function do the production notes serve?",
        "options": [
          "They certify that the final sentence is the only possible translation",
          "They replace the documentary’s original audio",
          "They make a translation decision accountable"
        ],
        "answers": [
          "They make a translation decision accountable"
        ],
        "explanation": "The notes disclose alternatives and criteria."
      },
      {
        "id": "fr-c2-u02-language-q01",
        "sourceStepId": "c2-grammar-c2-g04",
        "prompt": "« On lui prête cette intention » means that the speaker…",
        "options": [
          "repeats an exact confession",
          "confirms the intention as an observed fact",
          "reports an attribution without establishing its truth"
        ],
        "answers": [
          "reports an attribution without establishing its truth"
        ],
        "explanation": "Prêter an intention assigns a claim to others."
      },
      {
        "id": "fr-c2-u02-language-q02",
        "sourceStepId": "c2-grammar-c2-g05",
        "prompt": "Complete: « Le critique ne confirme pas la thèse ; il la ___ seulement. » (évoquer, present)",
        "answers": [
          "évoque"
        ],
        "explanation": "Évoquer suggests mentioning rather than certifying."
      },
      {
        "id": "fr-c2-u02-language-q03",
        "sourceStepId": "c2-grammar-c2-g06",
        "prompt": "Choose the most cautious reporting verb for an unverified possibility.",
        "options": [
          "envisage",
          "garantit",
          "prouve"
        ],
        "answers": [
          "envisage"
        ],
        "explanation": "Envisager does not assert proof."
      },
      {
        "id": "fr-c2-u02-language-q04",
        "sourceStepId": "c2-grammar-c2-g04",
        "prompt": "Complete: « Voici ce ___ l’équipe a besoin pour traduire la scène. »",
        "answers": [
          "dont"
        ],
        "explanation": "Avoir besoin de selects dont."
      },
      {
        "id": "fr-c2-u02-language-q05",
        "sourceStepId": "c2-grammar-c2-g05",
        "prompt": "Choose: « Ce à ___ nous faisons référence est précisé dans l’annexe. »",
        "options": [
          "qui",
          "dont",
          "quoi"
        ],
        "answers": [
          "quoi"
        ],
        "explanation": "Faire référence à calls for à quoi."
      },
      {
        "id": "fr-c2-u02-language-q06",
        "sourceStepId": "c2-grammar-c2-g06",
        "prompt": "In « Selon que l’intonation monte ou descend », what does selon que express?",
        "options": [
          "A statement attributed to a linguist",
          "An alternative condition",
          "A consequence guaranteed by a rule"
        ],
        "answers": [
          "An alternative condition"
        ],
        "explanation": "Selon que sets up contingent alternatives."
      },
      {
        "id": "fr-c2-u02-language-q07",
        "sourceStepId": "c2-grammar-c2-g04",
        "prompt": "Which version names the responsible actor most clearly?",
        "options": [
          "La direction a supprimé la ligne.",
          "Il a été procédé à une suppression.",
          "La ligne a été supprimée."
        ],
        "answers": [
          "La direction a supprimé la ligne."
        ],
        "explanation": "An active clause names the actor."
      },
      {
        "id": "fr-c2-u02-language-q08",
        "sourceStepId": "c2-grammar-c2-g05",
        "prompt": "Complete the relative: « Une enquête, ___ la provenance est discutée, reste consultable. »",
        "answers": [
          "dont"
        ],
        "explanation": "Provenance de cette enquête permits dont."
      },
      {
        "id": "fr-c2-u02-language-q09",
        "sourceStepId": "c2-grammar-c2-g06",
        "prompt": "Which principle best explains a justified shift from dense prose to an information leaflet?",
        "options": [
          "Audience and use determine the appropriate register",
          "Every technical noun must be removed",
          "Long sentences are always incorrect"
        ],
        "answers": [
          "Audience and use determine the appropriate register"
        ],
        "explanation": "Register is functional, not a hierarchy of virtue."
      },
      {
        "id": "fr-c2-u02-language-q10",
        "sourceStepId": "c2-grammar-c2-g04",
        "prompt": "Turn « La commission a révisé le règlement » into a noun phrase: « La ___ du règlement ».",
        "answers": [
          "révision"
        ],
        "explanation": "Révision is the action noun formed from réviser. The old object becomes du règlement."
      }
    ]
  },
  {
    "level": "C2",
    "unit": 3,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-c2-u03-source1-q1",
        "sourceStepId": "c2-reading-c2-r09",
        "context": "Une équipe compare les transports publics avant et après une réforme des horaires. Son graphique compte les voyageurs de trois lignes qui ont gagné des départs, mais omet une ligne dont le trajet a été raccourci. Les auteurs expliquent que les données de billetterie manquaient de cohérence sur celle-ci. Une note méthodologique reconnaît cette limite ; la synthèse destinée aux élus affirme pourtant que la réforme a amélioré l’accès sur l’ensemble du réseau. Une évaluatrice demande une conclusion limitée aux lignes observées et une estimation de l’effet de l’itinéraire absent. L’équipe admet que ses chiffres établissent une progression dans le sous-ensemble suivi, non l’amélioration générale annoncée.",
        "prompt": "The selective chart. What weakens the network-wide claim?",
        "options": [
          "All counted lines lost passengers",
          "A shortened route is outside the observation set",
          "The ticketing system was never used"
        ],
        "answers": [
          "A shortened route is outside the observation set"
        ],
        "explanation": "Missing-line data make the global claim unsupported."
      },
      {
        "id": "fr-c2-u03-source1-q2",
        "sourceStepId": "c2-reading-c2-r09",
        "context": "Une équipe compare les transports publics avant et après une réforme des horaires. Son graphique compte les voyageurs de trois lignes qui ont gagné des départs, mais omet une ligne dont le trajet a été raccourci. Les auteurs expliquent que les données de billetterie manquaient de cohérence sur celle-ci. Une note méthodologique reconnaît cette limite ; la synthèse destinée aux élus affirme pourtant que la réforme a amélioré l’accès sur l’ensemble du réseau. Une évaluatrice demande une conclusion limitée aux lignes observées et une estimation de l’effet de l’itinéraire absent. L’équipe admet que ses chiffres établissent une progression dans le sous-ensemble suivi, non l’amélioration générale annoncée.",
        "prompt": "The selective chart. Why was the shortened route omitted?",
        "options": [
          "Inconsistent ticketing data",
          "Its service did not change",
          "An official ban on reporting it"
        ],
        "answers": [
          "Inconsistent ticketing data"
        ],
        "explanation": "The team gave a stated data-quality reason."
      },
      {
        "id": "fr-c2-u03-source1-q3",
        "sourceStepId": "c2-reading-c2-r09",
        "context": "Une équipe compare les transports publics avant et après une réforme des horaires. Son graphique compte les voyageurs de trois lignes qui ont gagné des départs, mais omet une ligne dont le trajet a été raccourci. Les auteurs expliquent que les données de billetterie manquaient de cohérence sur celle-ci. Une note méthodologique reconnaît cette limite ; la synthèse destinée aux élus affirme pourtant que la réforme a amélioré l’accès sur l’ensemble du réseau. Une évaluatrice demande une conclusion limitée aux lignes observées et une estimation de l’effet de l’itinéraire absent. L’équipe admet que ses chiffres établissent une progression dans le sous-ensemble suivi, non l’amélioration générale annoncée.",
        "prompt": "The selective chart. What does the reviewer request?",
        "options": [
          "A claim limited to observed lines and an estimate of missing effects",
          "Removal of every positive finding",
          "A chart with no methodological notes"
        ],
        "answers": [
          "A claim limited to observed lines and an estimate of missing effects"
        ],
        "explanation": "The reviewer asks for proper scope and sensitivity analysis."
      },
      {
        "id": "fr-c2-u03-source1-q4",
        "sourceStepId": "c2-reading-c2-r09",
        "context": "Une équipe compare les transports publics avant et après une réforme des horaires. Son graphique compte les voyageurs de trois lignes qui ont gagné des départs, mais omet une ligne dont le trajet a été raccourci. Les auteurs expliquent que les données de billetterie manquaient de cohérence sur celle-ci. Une note méthodologique reconnaît cette limite ; la synthèse destinée aux élus affirme pourtant que la réforme a amélioré l’accès sur l’ensemble du réseau. Une évaluatrice demande une conclusion limitée aux lignes observées et une estimation de l’effet de l’itinéraire absent. L’équipe admet que ses chiffres établissent une progression dans le sous-ensemble suivi, non l’amélioration générale annoncée.",
        "prompt": "The selective chart. Which statement is supported by the evidence?",
        "options": [
          "The reform had no negative effects",
          "Every resident has easier access",
          "Observed lines improved under the selected measure"
        ],
        "answers": [
          "Observed lines improved under the selected measure"
        ],
        "explanation": "Only the measured subset can be described confidently."
      },
      {
        "id": "fr-c2-u03-source2-q1",
        "sourceStepId": "c2-reading-c2-r10",
        "context": "Un hôpital évalue un nouveau système de rappel des rendez-vous. Le nombre de consultations manquées baisse parmi les patients inscrits au service de messages. Le personnel constate cependant que l’inscription exige un téléphone personnel, alors que certaines personnes utilisent un appareil partagé. La clinique n’a pas compté les refus de participer et ne dispose pas de données comparables sur ces patients. La coordinatrice propose d’enregistrer les refus, d’étudier l’éventuelle exclusion de certains groupes et de demander pourquoi des personnes ne se sont pas inscrites. Le conseil de direction réclame malgré tout un pourcentage unique pour sa communication. La coordinatrice offre un chiffre prudent, rappelant qu’adoption, efficacité et équité ne constituent pas une seule mesure.",
        "prompt": "The treatment pilot. Who is missing from the reported improvement?",
        "options": [
          "Staff responsible for reminders",
          "Patients who did not enrol",
          "Patients who received messages"
        ],
        "answers": [
          "Patients who did not enrol"
        ],
        "explanation": "Nonparticipants are outside the measured group."
      },
      {
        "id": "fr-c2-u03-source2-q2",
        "sourceStepId": "c2-reading-c2-r10",
        "context": "Un hôpital évalue un nouveau système de rappel des rendez-vous. Le nombre de consultations manquées baisse parmi les patients inscrits au service de messages. Le personnel constate cependant que l’inscription exige un téléphone personnel, alors que certaines personnes utilisent un appareil partagé. La clinique n’a pas compté les refus de participer et ne dispose pas de données comparables sur ces patients. La coordinatrice propose d’enregistrer les refus, d’étudier l’éventuelle exclusion de certains groupes et de demander pourquoi des personnes ne se sont pas inscrites. Le conseil de direction réclame malgré tout un pourcentage unique pour sa communication. La coordinatrice offre un chiffre prudent, rappelant qu’adoption, efficacité et équité ne constituent pas une seule mesure.",
        "prompt": "The treatment pilot. Which condition may bias enrolment?",
        "options": [
          "Whether the hospital has a cafeteria",
          "Access to a personal smartphone",
          "The duration of the staff meeting"
        ],
        "answers": [
          "Access to a personal smartphone"
        ],
        "explanation": "A personal device is required."
      },
      {
        "id": "fr-c2-u03-source2-q3",
        "sourceStepId": "c2-reading-c2-r10",
        "context": "Un hôpital évalue un nouveau système de rappel des rendez-vous. Le nombre de consultations manquées baisse parmi les patients inscrits au service de messages. Le personnel constate cependant que l’inscription exige un téléphone personnel, alors que certaines personnes utilisent un appareil partagé. La clinique n’a pas compté les refus de participer et ne dispose pas de données comparables sur ces patients. La coordinatrice propose d’enregistrer les refus, d’étudier l’éventuelle exclusion de certains groupes et de demander pourquoi des personnes ne se sont pas inscrites. Le conseil de direction réclame malgré tout un pourcentage unique pour sa communication. La coordinatrice offre un chiffre prudent, rappelant qu’adoption, efficacité et équité ne constituent pas une seule mesure.",
        "prompt": "The treatment pilot. Which concepts does the coordinator distinguish?",
        "options": [
          "Uptake, effectiveness and equity",
          "Satisfaction, speed and billing",
          "Age, height and postcode"
        ],
        "answers": [
          "Uptake, effectiveness and equity"
        ],
        "explanation": "The text explicitly separates uptake, effect and fairness."
      },
      {
        "id": "fr-c2-u03-source2-q4",
        "sourceStepId": "c2-reading-c2-r10",
        "context": "Un hôpital évalue un nouveau système de rappel des rendez-vous. Le nombre de consultations manquées baisse parmi les patients inscrits au service de messages. Le personnel constate cependant que l’inscription exige un téléphone personnel, alors que certaines personnes utilisent un appareil partagé. La clinique n’a pas compté les refus de participer et ne dispose pas de données comparables sur ces patients. La coordinatrice propose d’enregistrer les refus, d’étudier l’éventuelle exclusion de certains groupes et de demander pourquoi des personnes ne se sont pas inscrites. Le conseil de direction réclame malgré tout un pourcentage unique pour sa communication. La coordinatrice offre un chiffre prudent, rappelant qu’adoption, efficacité et équité ne constituent pas une seule mesure.",
        "prompt": "The treatment pilot. Why is a single promotional percentage risky?",
        "options": [
          "It may obscure exclusion and generalisation limits",
          "It can only be calculated with a larger font",
          "It proves that no missed visits remain"
        ],
        "answers": [
          "It may obscure exclusion and generalisation limits"
        ],
        "explanation": "The headline would erase the relevant denominator and exclusions."
      },
      {
        "id": "fr-c2-u03-language-q01",
        "sourceStepId": "c2-grammar-c2-g07",
        "prompt": "Normal modern counterfactual: « Si nous avions anticipé, nous ___ changé la méthode. »",
        "answers": [
          "aurions"
        ],
        "explanation": "Si + pluperfect combines with the past conditional."
      },
      {
        "id": "fr-c2-u03-language-q02",
        "sourceStepId": "c2-grammar-c2-g08",
        "prompt": "Which is a present unreal hypothetical?",
        "options": [
          "Si le dossier est public, chacun le consulte.",
          "Si le dossier était public, chacun pourrait le consulter.",
          "Le dossier étant public, chacun le consulte."
        ],
        "answers": [
          "Si le dossier était public, chacun pourrait le consulter."
        ],
        "explanation": "Imperfect + conditional present signals a remote present condition."
      },
      {
        "id": "fr-c2-u03-language-q03",
        "sourceStepId": "c2-grammar-c2-g09",
        "prompt": "Literary « eût examiné » corresponds in ordinary French to which form?",
        "options": [
          "avait examiné",
          "examinera",
          "a examiné"
        ],
        "answers": [
          "avait examiné"
        ],
        "explanation": "The literary form can stand for an ordinary pluperfect in a hypothetical."
      },
      {
        "id": "fr-c2-u03-language-q04",
        "sourceStepId": "c2-grammar-c2-g07",
        "prompt": "Complete: « Tout au plus ___-on observer une tendance. » (pouvoir)",
        "answers": [
          "peut"
        ],
        "explanation": "A fronted restrictive marker commonly triggers inversion."
      },
      {
        "id": "fr-c2-u03-language-q05",
        "sourceStepId": "c2-grammar-c2-g08",
        "prompt": "« Il n’en demeure pas moins que la méthode éclaire le débat »…",
        "options": [
          "claims a contradiction has been proven",
          "declares the method useless",
          "keeps a claim despite an acknowledged reservation"
        ],
        "answers": [
          "keeps a claim despite an acknowledged reservation"
        ],
        "explanation": "The connector preserves a proposition after concession."
      },
      {
        "id": "fr-c2-u03-language-q06",
        "sourceStepId": "c2-grammar-c2-g09",
        "prompt": "Complete: « La moyenne masque des écarts ; il n’en demeure pas ___ que la série est utile. »",
        "answers": [
          "moins"
        ],
        "explanation": "Fixed concessive phrase."
      },
      {
        "id": "fr-c2-u03-language-q07",
        "sourceStepId": "c2-grammar-c2-g07",
        "prompt": "Choose the correct construction.",
        "options": [
          "Non que l’étude sera inutile, mais son usage doit être limité.",
          "Non que l’étude est inutile, mais son usage doit être limité.",
          "Non que l’étude soit inutile, mais son usage doit être limité."
        ],
        "answers": [
          "Non que l’étude soit inutile, mais son usage doit être limité."
        ],
        "explanation": "Non que generally takes subjunctive."
      },
      {
        "id": "fr-c2-u03-language-q08",
        "sourceStepId": "c2-grammar-c2-g08",
        "prompt": "In « Non parce qu’il serait inutile, mais parce qu’il est opaque », what is rejected?",
        "options": [
          "The existence of a second reason",
          "The fact that the project exists",
          "The first proposed reason"
        ],
        "answers": [
          "The first proposed reason"
        ],
        "explanation": "The structure explicitly rejects one causal explanation."
      },
      {
        "id": "fr-c2-u03-language-q09",
        "sourceStepId": "c2-grammar-c2-g09",
        "prompt": "Complete: « Nous demandons une explication, non qu’il ___ tout publier, mais parce qu’il faut justifier le tri. » (falloir)",
        "answers": [
          "faille"
        ],
        "explanation": "Non que requires subjunctive."
      },
      {
        "id": "fr-c2-u03-language-q10",
        "sourceStepId": "c2-grammar-c2-g07",
        "prompt": "What does a large confidence interval warrant?",
        "options": [
          "An unconditional causal proof",
          "A qualified claim about precision",
          "A conclusion that every estimate is wrong"
        ],
        "answers": [
          "A qualified claim about precision"
        ],
        "explanation": "The interval bears on uncertainty, not blanket falsity."
      }
    ]
  },
  {
    "level": "C2",
    "unit": 4,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-c2-u04-source1-q1",
        "sourceStepId": "c2-reading-c2-r13",
        "context": "Un centre d’archives reçoit un journal intime non signé consacré à la fermeture d’une usine côtière. La donatrice affirme qu’il appartenait à son grand-père, mais l’écriture diffère de celle de ses lettres connues. Une historienne compare le papier, les dates et les noms ; elle découvre que certains passages reproduisent des articles de presse. Le carnet reste précieux pour comprendre comment la fermeture fut racontée, même s’il ne peut être considéré entièrement comme un témoignage direct. L’institution souhaite l’exposer avec une notice distinguant provenance documentée, compilation probable et attribution incertaine. Un mécène estime que ce doute diminuera la valeur de l’objet. L’historienne répond qu’une présentation rigoureuse protège sa véritable signification historique.",
        "prompt": "The unsigned diary. What is uncertain about the diary?",
        "options": [
          "Its authorship and first-hand status",
          "The factory’s location",
          "Whether the donor exists"
        ],
        "answers": [
          "Its authorship and first-hand status"
        ],
        "explanation": "Handwriting and copied material complicate attribution."
      },
      {
        "id": "fr-c2-u04-source1-q2",
        "sourceStepId": "c2-reading-c2-r13",
        "context": "Un centre d’archives reçoit un journal intime non signé consacré à la fermeture d’une usine côtière. La donatrice affirme qu’il appartenait à son grand-père, mais l’écriture diffère de celle de ses lettres connues. Une historienne compare le papier, les dates et les noms ; elle découvre que certains passages reproduisent des articles de presse. Le carnet reste précieux pour comprendre comment la fermeture fut racontée, même s’il ne peut être considéré entièrement comme un témoignage direct. L’institution souhaite l’exposer avec une notice distinguant provenance documentée, compilation probable et attribution incertaine. Un mécène estime que ce doute diminuera la valeur de l’objet. L’historienne répond qu’une présentation rigoureuse protège sa véritable signification historique.",
        "prompt": "The unsigned diary. How can it remain valuable despite uncertainty?",
        "options": [
          "As a complete verbatim witness transcript",
          "As proof that newspapers fabricated events",
          "As evidence of subsequent remembrance"
        ],
        "answers": [
          "As evidence of subsequent remembrance"
        ],
        "explanation": "The diary documents memory even if some entries were compiled."
      },
      {
        "id": "fr-c2-u04-source1-q3",
        "sourceStepId": "c2-reading-c2-r13",
        "context": "Un centre d’archives reçoit un journal intime non signé consacré à la fermeture d’une usine côtière. La donatrice affirme qu’il appartenait à son grand-père, mais l’écriture diffère de celle de ses lettres connues. Une historienne compare le papier, les dates et les noms ; elle découvre que certains passages reproduisent des articles de presse. Le carnet reste précieux pour comprendre comment la fermeture fut racontée, même s’il ne peut être considéré entièrement comme un témoignage direct. L’institution souhaite l’exposer avec une notice distinguant provenance documentée, compilation probable et attribution incertaine. Un mécène estime que ce doute diminuera la valeur de l’objet. L’historienne répond qu’une présentation rigoureuse protège sa véritable signification historique.",
        "prompt": "The unsigned diary. What will the exhibition label separate?",
        "options": [
          "Verified provenance, likely compilation and unresolved attribution",
          "Only the donor’s positive comments",
          "The number of visitors by age"
        ],
        "answers": [
          "Verified provenance, likely compilation and unresolved attribution"
        ],
        "explanation": "The curator plans to make degrees of certainty legible."
      },
      {
        "id": "fr-c2-u04-source1-q4",
        "sourceStepId": "c2-reading-c2-r13",
        "context": "Un centre d’archives reçoit un journal intime non signé consacré à la fermeture d’une usine côtière. La donatrice affirme qu’il appartenait à son grand-père, mais l’écriture diffère de celle de ses lettres connues. Une historienne compare le papier, les dates et les noms ; elle découvre que certains passages reproduisent des articles de presse. Le carnet reste précieux pour comprendre comment la fermeture fut racontée, même s’il ne peut être considéré entièrement comme un témoignage direct. L’institution souhaite l’exposer avec une notice distinguant provenance documentée, compilation probable et attribution incertaine. Un mécène estime que ce doute diminuera la valeur de l’objet. L’historienne répond qu’une présentation rigoureuse protège sa véritable signification historique.",
        "prompt": "The unsigned diary. Why does the historian resist hiding doubt?",
        "options": [
          "The donor has asked for a blank label",
          "All archives must be kept secret",
          "It would misrepresent the object’s evidential status"
        ],
        "answers": [
          "It would misrepresent the object’s evidential status"
        ],
        "explanation": "The historian seeks an accurate account of the source."
      },
      {
        "id": "fr-c2-u04-source2-q1",
        "sourceStepId": "c2-reading-c2-r14",
        "context": "Un metteur en scène présente une pièce classique sans la réconciliation finale. Une critique qualifie cette suppression de trahison ; le metteur en scène prétend qu’elle fait apparaître le conflit encore présent sous une conclusion trop harmonieuse. Les deux conviennent que l’auteur avait bien écrit une réconciliation, mais divergent sur l’effet éthique de sa représentation actuelle. Pendant une rencontre, une comédienne souligne que la dernière scène repose sur une promesse conditionnelle et non sur une garantie de changement. Ce détail ne clôt pas la controverse : il complique à la fois la lecture du metteur en scène et celle de sa contradictrice. Le texte original conserve peut-être une hésitation que les deux avaient d’abord négligée.",
        "prompt": "A director’s new ending. What do the critic and director agree about?",
        "options": [
          "The author opposed every staging change",
          "The new version follows the ending exactly",
          "The original text included a reconciliation"
        ],
        "answers": [
          "The original text included a reconciliation"
        ],
        "explanation": "They accept the existence of the original ending."
      },
      {
        "id": "fr-c2-u04-source2-q2",
        "sourceStepId": "c2-reading-c2-r14",
        "context": "Un metteur en scène présente une pièce classique sans la réconciliation finale. Une critique qualifie cette suppression de trahison ; le metteur en scène prétend qu’elle fait apparaître le conflit encore présent sous une conclusion trop harmonieuse. Les deux conviennent que l’auteur avait bien écrit une réconciliation, mais divergent sur l’effet éthique de sa représentation actuelle. Pendant une rencontre, une comédienne souligne que la dernière scène repose sur une promesse conditionnelle et non sur une garantie de changement. Ce détail ne clôt pas la controverse : il complique à la fois la lecture du metteur en scène et celle de sa contradictrice. Le texte original conserve peut-être une hésitation que les deux avaient d’abord négligée.",
        "prompt": "A director’s new ending. What evidence complicates their disagreement?",
        "options": [
          "The theatre was sold out",
          "The original promise was conditional",
          "The actors preferred fewer scenes"
        ],
        "answers": [
          "The original promise was conditional"
        ],
        "explanation": "The conditional wording undermines absolute readings."
      },
      {
        "id": "fr-c2-u04-source2-q3",
        "sourceStepId": "c2-reading-c2-r14",
        "context": "Un metteur en scène présente une pièce classique sans la réconciliation finale. Une critique qualifie cette suppression de trahison ; le metteur en scène prétend qu’elle fait apparaître le conflit encore présent sous une conclusion trop harmonieuse. Les deux conviennent que l’auteur avait bien écrit une réconciliation, mais divergent sur l’effet éthique de sa représentation actuelle. Pendant une rencontre, une comédienne souligne que la dernière scène repose sur une promesse conditionnelle et non sur une garantie de changement. Ce détail ne clôt pas la controverse : il complique à la fois la lecture du metteur en scène et celle de sa contradictrice. Le texte original conserve peut-être une hésitation que les deux avaient d’abord négligée.",
        "prompt": "A director’s new ending. What does the director claim the omission reveals?",
        "options": [
          "An error in the programme’s dates",
          "An unresolved conflict beneath a neat resolution",
          "A lack of theatrical technique"
        ],
        "answers": [
          "An unresolved conflict beneath a neat resolution"
        ],
        "explanation": "The revision foregrounds the remaining conflict."
      },
      {
        "id": "fr-c2-u04-source2-q4",
        "sourceStepId": "c2-reading-c2-r14",
        "context": "Un metteur en scène présente une pièce classique sans la réconciliation finale. Une critique qualifie cette suppression de trahison ; le metteur en scène prétend qu’elle fait apparaître le conflit encore présent sous une conclusion trop harmonieuse. Les deux conviennent que l’auteur avait bien écrit une réconciliation, mais divergent sur l’effet éthique de sa représentation actuelle. Pendant une rencontre, une comédienne souligne que la dernière scène repose sur une promesse conditionnelle et non sur une garantie de changement. Ce détail ne clôt pas la controverse : il complique à la fois la lecture du metteur en scène et celle de sa contradictrice. Le texte original conserve peut-être une hésitation que les deux avaient d’abord négligée.",
        "prompt": "A director’s new ending. Why does the actor’s observation not settle the debate?",
        "options": [
          "Textual nuance still permits competing ethical interpretations",
          "The original play no longer exists",
          "The reviewer refused to read the script"
        ],
        "answers": [
          "Textual nuance still permits competing ethical interpretations"
        ],
        "explanation": "A conditional promise does not dictate one staging decision."
      },
      {
        "id": "fr-c2-u04-language-q01",
        "sourceStepId": "c2-grammar-c2-g10",
        "prompt": "Narrative event in literary French: « Elle ___ la lettre puis sortit. » (lire, passé simple)",
        "answers": [
          "lut"
        ],
        "explanation": "Lut is the passé simple of lire."
      },
      {
        "id": "fr-c2-u04-language-q02",
        "sourceStepId": "c2-grammar-c2-g11",
        "prompt": "Background in a literary scene: « La pluie ___ tandis que la porte s’ouvrit. » (tomber, imparfait)",
        "answers": [
          "tombait"
        ],
        "explanation": "Imparfait describes the ongoing setting."
      },
      {
        "id": "fr-c2-u04-language-q03",
        "sourceStepId": "c2-grammar-c2-g12",
        "prompt": "Which line most likely contains free indirect discourse?",
        "options": [
          "Il avait donc menti ? Quelle insolence !",
          "Elle dit : « Il a menti. »",
          "Elle écrivit une lettre datée de lundi."
        ],
        "answers": [
          "Il avait donc menti ? Quelle insolence !"
        ],
        "explanation": "Rhetorical question and evaluation can reflect a character’s unannounced voice."
      },
      {
        "id": "fr-c2-u04-language-q04",
        "sourceStepId": "c2-grammar-c2-g10",
        "prompt": "Does free indirect discourse necessarily prove a character’s belief is true?",
        "options": [
          "Only in a legal report",
          "No",
          "Yes"
        ],
        "answers": [
          "No"
        ],
        "explanation": "The character’s perspective is not an omniscient fact."
      },
      {
        "id": "fr-c2-u04-language-q05",
        "sourceStepId": "c2-grammar-c2-g11",
        "prompt": "Complete the inversion: « À peine ___-il sorti que l’alarme retentit. » (être, imperfect)",
        "answers": [
          "était"
        ],
        "explanation": "Inverted auxiliary in temporal construction."
      },
      {
        "id": "fr-c2-u04-language-q06",
        "sourceStepId": "c2-grammar-c2-g12",
        "prompt": "« À peine avait-elle parlé ___ les portes se fermèrent. »",
        "answers": [
          "que"
        ],
        "explanation": "Immediate succession: à peine…que."
      },
      {
        "id": "fr-c2-u04-language-q07",
        "sourceStepId": "c2-grammar-c2-g10",
        "prompt": "Choose the correctly agreed detached participle.",
        "options": [
          "Les archives consultées, le chercheur rédigea sa note.",
          "Les archives consultés, le chercheur rédigea sa note.",
          "Les archives consulté, le chercheur rédigea sa note."
        ],
        "answers": [
          "Les archives consultées, le chercheur rédigea sa note."
        ],
        "explanation": "Consultées agrees with feminine plural archives."
      },
      {
        "id": "fr-c2-u04-language-q08",
        "sourceStepId": "c2-grammar-c2-g11",
        "prompt": "Why must a museum label distinguish confirmed provenance from conjecture?",
        "options": [
          "To guarantee all conflicting evidence disappears",
          "To prevent visitors from asking questions",
          "To avoid promoting an inference to a fact"
        ],
        "answers": [
          "To avoid promoting an inference to a fact"
        ],
        "explanation": "Degrees of certainty matter in source interpretation."
      },
      {
        "id": "fr-c2-u04-language-q09",
        "sourceStepId": "c2-grammar-c2-g12",
        "prompt": "Complete: « Le témoin ___ son récit en 1924. » (rédiger, passé simple)",
        "answers": [
          "rédigea"
        ],
        "explanation": "Third-person -er passé simple."
      },
      {
        "id": "fr-c2-u04-language-q10",
        "sourceStepId": "c2-grammar-c2-g10",
        "prompt": "Which temporal connector makes a sequence explicit in ordinary prose?",
        "options": [
          "Pourtant que",
          "Une fois que",
          "Puisque si"
        ],
        "answers": [
          "Une fois que"
        ],
        "explanation": "Une fois que introduces a completed prior event."
      }
    ]
  },
  {
    "level": "C2",
    "unit": 5,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-c2-u05-source1-q1",
        "sourceStepId": "c2-reading-c2-r17",
        "context": "Un conseil territorial refuse une subvention à une association de quartier au motif que son projet serait « insuffisamment conforme aux priorités ». Le guide de candidature énumère cinq priorités sans les hiérarchiser. Une deuxième association reçoit une aide pour un projet proche, et le conseil refuse d’expliquer les distinctions appliquées. La médiatrice ne demande pas que les deux organismes obtiennent la même somme. Elle souhaite que les critères décisifs et les éléments retenus soient communiqués afin que la différence de traitement puisse être contestée. Le conseil propose de publier uniquement les notes finales. La médiatrice observe que des chiffres sans explication de leur calcul ne constituent pas une motivation intelligible.",
        "prompt": "The unexplained rejection. What is missing from the grant decision?",
        "options": [
          "A universally identical grant amount",
          "A list of the associations’ postal addresses",
          "An intelligible explanation of the decisive criteria"
        ],
        "answers": [
          "An intelligible explanation of the decisive criteria"
        ],
        "explanation": "The applicant cannot tell why priorities were applied differently."
      },
      {
        "id": "fr-c2-u05-source1-q2",
        "sourceStepId": "c2-reading-c2-r17",
        "context": "Un conseil territorial refuse une subvention à une association de quartier au motif que son projet serait « insuffisamment conforme aux priorités ». Le guide de candidature énumère cinq priorités sans les hiérarchiser. Une deuxième association reçoit une aide pour un projet proche, et le conseil refuse d’expliquer les distinctions appliquées. La médiatrice ne demande pas que les deux organismes obtiennent la même somme. Elle souhaite que les critères décisifs et les éléments retenus soient communiqués afin que la différence de traitement puisse être contestée. Le conseil propose de publier uniquement les notes finales. La médiatrice observe que des chiffres sans explication de leur calcul ne constituent pas une motivation intelligible.",
        "prompt": "The unexplained rejection. What does the ombudsperson not demand?",
        "options": [
          "Equal funding regardless of circumstances",
          "Disclosure of relevant criteria",
          "A reviewable explanation"
        ],
        "answers": [
          "Equal funding regardless of circumstances"
        ],
        "explanation": "She explicitly accepts different outcomes when justified."
      },
      {
        "id": "fr-c2-u05-source1-q3",
        "sourceStepId": "c2-reading-c2-r17",
        "context": "Un conseil territorial refuse une subvention à une association de quartier au motif que son projet serait « insuffisamment conforme aux priorités ». Le guide de candidature énumère cinq priorités sans les hiérarchiser. Une deuxième association reçoit une aide pour un projet proche, et le conseil refuse d’expliquer les distinctions appliquées. La médiatrice ne demande pas que les deux organismes obtiennent la même somme. Elle souhaite que les critères décisifs et les éléments retenus soient communiqués afin que la différence de traitement puisse être contestée. Le conseil propose de publier uniquement les notes finales. La médiatrice observe que des chiffres sans explication de leur calcul ne constituent pas une motivation intelligible.",
        "prompt": "The unexplained rejection. Why are final scores alone inadequate?",
        "options": [
          "Their calculation and weighting remain opaque",
          "Numbers are forbidden in grants decisions",
          "The organisation never supplied a proposal"
        ],
        "answers": [
          "Their calculation and weighting remain opaque"
        ],
        "explanation": "Scores do not identify the reasoning."
      },
      {
        "id": "fr-c2-u05-source1-q4",
        "sourceStepId": "c2-reading-c2-r17",
        "context": "Un conseil territorial refuse une subvention à une association de quartier au motif que son projet serait « insuffisamment conforme aux priorités ». Le guide de candidature énumère cinq priorités sans les hiérarchiser. Une deuxième association reçoit une aide pour un projet proche, et le conseil refuse d’expliquer les distinctions appliquées. La médiatrice ne demande pas que les deux organismes obtiennent la même somme. Elle souhaite que les critères décisifs et les éléments retenus soient communiqués afin que la différence de traitement puisse être contestée. Le conseil propose de publier uniquement les notes finales. La médiatrice observe que des chiffres sans explication de leur calcul ne constituent pas une motivation intelligible.",
        "prompt": "The unexplained rejection. What possibility should the explanation preserve?",
        "options": [
          "Meaningful contestation",
          "Guaranteed approval of the application",
          "A change of the council’s official language"
        ],
        "answers": [
          "Meaningful contestation"
        ],
        "explanation": "Reasons allow affected parties to challenge a decision."
      },
      {
        "id": "fr-c2-u05-source2-q1",
        "sourceStepId": "c2-reading-c2-r18",
        "context": "Un employeur retire une ingénieure d’un projet après avoir reçu une plainte sur l’accès à certaines données. Les journaux de connexion contestés ne lui sont pas communiqués et elle ne peut répondre avant la diffusion d’une note interne. L’enquête confirme ensuite un problème de sécurité, mais découvre qu’un autre salarié utilisait le même compte partagé. Les enquêteurs distinguent la défaillance technique, la politique de gestion des comptes et les actes individuels. Ils recommandent des mesures de protection immédiates sans attribuer prématurément une faute personnelle. Un responsable estime que l’examen prend trop de temps. Le rapport lui répond que la vitesse ne remplace ni l’accès aux preuves ni la possibilité loyale de les contester.",
        "prompt": "A rushed disciplinary process. What makes the initial process procedurally weak?",
        "options": [
          "The project did not involve data access",
          "The engineer lacked the disputed evidence and a chance to respond",
          "No genuine security issue existed"
        ],
        "answers": [
          "The engineer lacked the disputed evidence and a chance to respond"
        ],
        "explanation": "A response requires access to the allegations."
      },
      {
        "id": "fr-c2-u05-source2-q2",
        "sourceStepId": "c2-reading-c2-r18",
        "context": "Un employeur retire une ingénieure d’un projet après avoir reçu une plainte sur l’accès à certaines données. Les journaux de connexion contestés ne lui sont pas communiqués et elle ne peut répondre avant la diffusion d’une note interne. L’enquête confirme ensuite un problème de sécurité, mais découvre qu’un autre salarié utilisait le même compte partagé. Les enquêteurs distinguent la défaillance technique, la politique de gestion des comptes et les actes individuels. Ils recommandent des mesures de protection immédiates sans attribuer prématurément une faute personnelle. Un responsable estime que l’examen prend trop de temps. Le rapport lui répond que la vitesse ne remplace ni l’accès aux preuves ni la possibilité loyale de les contester.",
        "prompt": "A rushed disciplinary process. What does the shared account complicate?",
        "options": [
          "Attribution of individual responsibility",
          "Whether logs exist",
          "The date on the notice"
        ],
        "answers": [
          "Attribution of individual responsibility"
        ],
        "explanation": "The logs do not uniquely identify one person."
      },
      {
        "id": "fr-c2-u05-source2-q3",
        "sourceStepId": "c2-reading-c2-r18",
        "context": "Un employeur retire une ingénieure d’un projet après avoir reçu une plainte sur l’accès à certaines données. Les journaux de connexion contestés ne lui sont pas communiqués et elle ne peut répondre avant la diffusion d’une note interne. L’enquête confirme ensuite un problème de sécurité, mais découvre qu’un autre salarié utilisait le même compte partagé. Les enquêteurs distinguent la défaillance technique, la politique de gestion des comptes et les actes individuels. Ils recommandent des mesures de protection immédiates sans attribuer prématurément une faute personnelle. Un responsable estime que l’examen prend trop de temps. Le rapport lui répond que la vitesse ne remplace ni l’accès aux preuves ni la possibilité loyale de les contester.",
        "prompt": "A rushed disciplinary process. What distinction do investigators preserve?",
        "options": [
          "Old software versus new monitors",
          "Systemic control failures versus personal misconduct",
          "The office versus the workshop"
        ],
        "answers": [
          "Systemic control failures versus personal misconduct"
        ],
        "explanation": "The review separates policies, technical issues and acts of individuals."
      },
      {
        "id": "fr-c2-u05-source2-q4",
        "sourceStepId": "c2-reading-c2-r18",
        "context": "Un employeur retire une ingénieure d’un projet après avoir reçu une plainte sur l’accès à certaines données. Les journaux de connexion contestés ne lui sont pas communiqués et elle ne peut répondre avant la diffusion d’une note interne. L’enquête confirme ensuite un problème de sécurité, mais découvre qu’un autre salarié utilisait le même compte partagé. Les enquêteurs distinguent la défaillance technique, la politique de gestion des comptes et les actes individuels. Ils recommandent des mesures de protection immédiates sans attribuer prématurément une faute personnelle. Un responsable estime que l’examen prend trop de temps. Le rapport lui répond que la vitesse ne remplace ni l’accès aux preuves ni la possibilité loyale de les contester.",
        "prompt": "A rushed disciplinary process. Which response can proceed without prejudging guilt?",
        "options": [
          "Publishing an accusation as a proven verdict",
          "Cancelling every disciplinary right",
          "Immediate security safeguards"
        ],
        "answers": [
          "Immediate security safeguards"
        ],
        "explanation": "A technical correction need not await attribution of personal fault."
      },
      {
        "id": "fr-c2-u05-language-q01",
        "sourceStepId": "c2-grammar-c2-g13",
        "prompt": "Complete: « Au cas où le financement ___ insuffisant, la règle sera revue. » (être, conditional present)",
        "answers": [
          "serait"
        ],
        "explanation": "Au cas où takes conditional."
      },
      {
        "id": "fr-c2-u05-language-q02",
        "sourceStepId": "c2-grammar-c2-g14",
        "prompt": "Complete: « Pour peu que la procédure ___ publique, les recours seront possibles. » (être)",
        "answers": [
          "soit"
        ],
        "explanation": "Pour peu que takes subjunctive."
      },
      {
        "id": "fr-c2-u05-language-q03",
        "sourceStepId": "c2-grammar-c2-g15",
        "prompt": "Which wording names an enforceable duty-bearer?",
        "options": [
          "La justification serait sans doute bienvenue.",
          "Il incombe au service de justifier le refus.",
          "On pourrait peut-être expliquer."
        ],
        "answers": [
          "Il incombe au service de justifier le refus."
        ],
        "explanation": "Incomber à assigns responsibility."
      },
      {
        "id": "fr-c2-u05-language-q04",
        "sourceStepId": "c2-grammar-c2-g13",
        "prompt": "« Ils ne sont pas tenus de signer » means…",
        "options": [
          "They have already signed",
          "They are not required to sign",
          "They are forbidden to sign"
        ],
        "answers": [
          "They are not required to sign"
        ],
        "explanation": "Not required differs from prohibited."
      },
      {
        "id": "fr-c2-u05-language-q05",
        "sourceStepId": "c2-grammar-c2-g14",
        "prompt": "Complete: « Il incombe ___ autorités de contrôler la procédure. »",
        "answers": [
          "aux"
        ],
        "explanation": "À + les contracts to aux."
      },
      {
        "id": "fr-c2-u05-language-q06",
        "sourceStepId": "c2-grammar-c2-g15",
        "prompt": "Choose the correct participle in this recipient construction.",
        "options": [
          "Elle s’est vus remettre un avis.",
          "Elle s’est vue remettre un avis.",
          "Elle s’est vu remettre un avis."
        ],
        "answers": [
          "Elle s’est vu remettre un avis."
        ],
        "explanation": "Vu is invariable before infinitive when the subject is recipient."
      },
      {
        "id": "fr-c2-u05-language-q07",
        "sourceStepId": "c2-grammar-c2-g13",
        "prompt": "Choose the sentence with past-participle agreement.",
        "options": [
          "Elle s’est vue écartée.",
          "Elle s’est vus écartée.",
          "Elle s’est vu écartée."
        ],
        "answers": [
          "Elle s’est vue écartée."
        ],
        "explanation": "Vue agrees when followed by a past participle, not infinitive."
      },
      {
        "id": "fr-c2-u05-language-q08",
        "sourceStepId": "c2-grammar-c2-g14",
        "prompt": "What risk arises in « Il a été décidé de suspendre l’aide »?",
        "options": [
          "The tense identifies the decision-maker precisely",
          "The decision-maker is not identified",
          "The sentence is grammatically impossible"
        ],
        "answers": [
          "The decision-maker is not identified"
        ],
        "explanation": "Impersonal passive hides agency."
      },
      {
        "id": "fr-c2-u05-language-q09",
        "sourceStepId": "c2-grammar-c2-g15",
        "prompt": "Complete: « Les responsables sont tenus ___ conserver les pièces. »",
        "answers": [
          "de"
        ],
        "explanation": "Tenu de + infinitive."
      },
      {
        "id": "fr-c2-u05-language-q10",
        "sourceStepId": "c2-grammar-c2-g13",
        "prompt": "Which claim respects an accused person’s procedural rights?",
        "options": [
          "A quick accusation is more important than evidence.",
          "The allegation proves guilt.",
          "The inquiry has identified an unresolved allegation."
        ],
        "answers": [
          "The inquiry has identified an unresolved allegation."
        ],
        "explanation": "The first formulation distinguishes allegation from finding."
      }
    ]
  },
  {
    "level": "C2",
    "unit": 6,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-c2-u06-source1-q1",
        "sourceStepId": "c2-reading-c2-r21",
        "context": "Une région présente un niveau marin unique prévu pour 2050 et le qualifie de prévision, non de scénario. Ses consultants ont pourtant étudié trois trajectoires d’émissions et plusieurs hypothèses d’affaissement local des sols. Des habitants du littoral demandent de combien le résultat varierait selon ces hypothèses. Un technicien soutient que le public préfère un nombre simple ; une représentante associative rétorque qu’effacer l’incertitude prive les foyers d’informations nécessaires à leur préparation. La région publie finalement un graphique révisé distinguant tendances observées, fourchettes modélisées et décisions prudentes dans les différents scénarios. Le problème initial tenait moins au calcul qu’au statut attribué à son résultat.",
        "prompt": "The coastal forecast. What does the initial presentation conceal?",
        "options": [
          "The dependence on multiple modelling assumptions",
          "The location of the coastline",
          "Whether technicians have a projector"
        ],
        "answers": [
          "The dependence on multiple modelling assumptions"
        ],
        "explanation": "A single figure hides scenarios and subsidence assumptions."
      },
      {
        "id": "fr-c2-u06-source1-q2",
        "sourceStepId": "c2-reading-c2-r21",
        "context": "Une région présente un niveau marin unique prévu pour 2050 et le qualifie de prévision, non de scénario. Ses consultants ont pourtant étudié trois trajectoires d’émissions et plusieurs hypothèses d’affaissement local des sols. Des habitants du littoral demandent de combien le résultat varierait selon ces hypothèses. Un technicien soutient que le public préfère un nombre simple ; une représentante associative rétorque qu’effacer l’incertitude prive les foyers d’informations nécessaires à leur préparation. La région publie finalement un graphique révisé distinguant tendances observées, fourchettes modélisées et décisions prudentes dans les différents scénarios. Le problème initial tenait moins au calcul qu’au statut attribué à son résultat.",
        "prompt": "The coastal forecast. Why does the representative favour ranges?",
        "options": [
          "Ranges automatically reduce sea level",
          "Households need uncertainty information for planning",
          "Every possible figure is equally probable"
        ],
        "answers": [
          "Households need uncertainty information for planning"
        ],
        "explanation": "The planning consequences vary by assumptions."
      },
      {
        "id": "fr-c2-u06-source1-q3",
        "sourceStepId": "c2-reading-c2-r21",
        "context": "Une région présente un niveau marin unique prévu pour 2050 et le qualifie de prévision, non de scénario. Ses consultants ont pourtant étudié trois trajectoires d’émissions et plusieurs hypothèses d’affaissement local des sols. Des habitants du littoral demandent de combien le résultat varierait selon ces hypothèses. Un technicien soutient que le public préfère un nombre simple ; une représentante associative rétorque qu’effacer l’incertitude prive les foyers d’informations nécessaires à leur préparation. La région publie finalement un graphique révisé distinguant tendances observées, fourchettes modélisées et décisions prudentes dans les différents scénarios. Le problème initial tenait moins au calcul qu’au statut attribué à son résultat.",
        "prompt": "The coastal forecast. What three categories appear in the revised chart?",
        "options": [
          "Observed trends, modelled ranges and robust decisions",
          "Historical photographs, quotations and advertisements",
          "Only the lowest, middle and highest rainfall totals"
        ],
        "answers": [
          "Observed trends, modelled ranges and robust decisions"
        ],
        "explanation": "The revised chart clarifies evidence, projections and action."
      },
      {
        "id": "fr-c2-u06-source1-q4",
        "sourceStepId": "c2-reading-c2-r21",
        "context": "Une région présente un niveau marin unique prévu pour 2050 et le qualifie de prévision, non de scénario. Ses consultants ont pourtant étudié trois trajectoires d’émissions et plusieurs hypothèses d’affaissement local des sols. Des habitants du littoral demandent de combien le résultat varierait selon ces hypothèses. Un technicien soutient que le public préfère un nombre simple ; une représentante associative rétorque qu’effacer l’incertitude prive les foyers d’informations nécessaires à leur préparation. La région publie finalement un graphique révisé distinguant tendances observées, fourchettes modélisées et décisions prudentes dans les différents scénarios. Le problème initial tenait moins au calcul qu’au statut attribué à son résultat.",
        "prompt": "The coastal forecast. What is the central communication problem?",
        "options": [
          "Presenting scenario-dependent estimates as a single forecast",
          "A lack of interest in local environmental issues",
          "The use of graphs rather than photographs"
        ],
        "answers": [
          "Presenting scenario-dependent estimates as a single forecast"
        ],
        "explanation": "The status of the number was overstated."
      },
      {
        "id": "fr-c2-u06-source2-q1",
        "sourceStepId": "c2-reading-c2-r22",
        "context": "Une université emploie un logiciel pour détecter d’éventuels plagiats. Une étudiante est sanctionnée après que le système a signalé un passage contenant une citation correctement référencée. Le premier examen se contente de répéter le score informatique. Une seconde personne consulte la source et constate que la citation était attribuée ; la sanction est annulée. L’établissement instaure alors une procédure d’appel exigeant une explication humaine du passage contesté. Les enseignants continuent d’utiliser le repérage automatique, mais ne peuvent plus traiter une probabilité comme un verdict disciplinaire. La nouvelle procédure ne promet pas une détection sans erreur : elle organise le droit de contester une erreur et la possibilité de la corriger.",
        "prompt": "The algorithmic appeal. What caused the mistaken penalty?",
        "options": [
          "A student’s refusal to submit the essay",
          "A flagged but properly cited quotation",
          "A confirmed uncited copied essay"
        ],
        "answers": [
          "A flagged but properly cited quotation"
        ],
        "explanation": "The system misclassified an acknowledged quotation."
      },
      {
        "id": "fr-c2-u06-source2-q2",
        "sourceStepId": "c2-reading-c2-r22",
        "context": "Une université emploie un logiciel pour détecter d’éventuels plagiats. Une étudiante est sanctionnée après que le système a signalé un passage contenant une citation correctement référencée. Le premier examen se contente de répéter le score informatique. Une seconde personne consulte la source et constate que la citation était attribuée ; la sanction est annulée. L’établissement instaure alors une procédure d’appel exigeant une explication humaine du passage contesté. Les enseignants continuent d’utiliser le repérage automatique, mais ne peuvent plus traiter une probabilité comme un verdict disciplinaire. La nouvelle procédure ne promet pas une détection sans erreur : elle organise le droit de contester une erreur et la possibilité de la corriger.",
        "prompt": "The algorithmic appeal. Why was the first review inadequate?",
        "options": [
          "It asked for a human explanation",
          "It consulted the original source",
          "It repeated the score without checking the source"
        ],
        "answers": [
          "It repeated the score without checking the source"
        ],
        "explanation": "An automated score alone does not establish misconduct."
      },
      {
        "id": "fr-c2-u06-source2-q3",
        "sourceStepId": "c2-reading-c2-r22",
        "context": "Une université emploie un logiciel pour détecter d’éventuels plagiats. Une étudiante est sanctionnée après que le système a signalé un passage contenant une citation correctement référencée. Le premier examen se contente de répéter le score informatique. Une seconde personne consulte la source et constate que la citation était attribuée ; la sanction est annulée. L’établissement instaure alors une procédure d’appel exigeant une explication humaine du passage contesté. Les enseignants continuent d’utiliser le repérage automatique, mais ne peuvent plus traiter une probabilité comme un verdict disciplinaire. La nouvelle procédure ne promet pas une détection sans erreur : elle organise le droit de contester une erreur et la possibilité de la corriger.",
        "prompt": "The algorithmic appeal. What change did the university make?",
        "options": [
          "Human review and an appeal pathway",
          "Automatic penalties without explanation",
          "A permanent ban on all automated tools"
        ],
        "answers": [
          "Human review and an appeal pathway"
        ],
        "explanation": "The system remains but decisions become contestable."
      },
      {
        "id": "fr-c2-u06-source2-q4",
        "sourceStepId": "c2-reading-c2-r22",
        "context": "Une université emploie un logiciel pour détecter d’éventuels plagiats. Une étudiante est sanctionnée après que le système a signalé un passage contenant une citation correctement référencée. Le premier examen se contente de répéter le score informatique. Une seconde personne consulte la source et constate que la citation était attribuée ; la sanction est annulée. L’établissement instaure alors une procédure d’appel exigeant une explication humaine du passage contesté. Les enseignants continuent d’utiliser le repérage automatique, mais ne peuvent plus traiter une probabilité comme un verdict disciplinaire. La nouvelle procédure ne promet pas une détection sans erreur : elle organise le droit de contester une erreur et la possibilité de la corriger.",
        "prompt": "The algorithmic appeal. Which claim is carefully avoided?",
        "options": [
          "That students may appeal",
          "That properly cited quotations exist",
          "That the new process guarantees zero errors"
        ],
        "answers": [
          "That the new process guarantees zero errors"
        ],
        "explanation": "The final sentence rejects a promise of infallibility."
      },
      {
        "id": "fr-c2-u06-language-q01",
        "sourceStepId": "c2-grammar-c2-g16",
        "prompt": "Complete the decreasing correlation: « ___ l’indice est agrégé, moins il décrit le détail local. »",
        "answers": [
          "Plus"
        ],
        "explanation": "Paired comparative."
      },
      {
        "id": "fr-c2-u06-language-q02",
        "sourceStepId": "c2-grammar-c2-g17",
        "prompt": "« La carte est d’autant plus utile que les zones manquantes sont signalées » gives…",
        "options": [
          "a simple comparison of two cities",
          "a reason for the increased value of the map",
          "proof that a map is infallible"
        ],
        "answers": [
          "a reason for the increased value of the map"
        ],
        "explanation": "D’autant plus…que introduces the reason for the degree."
      },
      {
        "id": "fr-c2-u06-language-q03",
        "sourceStepId": "c2-grammar-c2-g18",
        "prompt": "Complete: « Cette limite est d’autant ___ grave que les décisions sont irréversibles. »",
        "answers": [
          "plus"
        ],
        "explanation": "The degree of gravity is intensified."
      },
      {
        "id": "fr-c2-u06-language-q04",
        "sourceStepId": "c2-grammar-c2-g16",
        "prompt": "Which statement rejects a supposed implication while accepting the policy?",
        "options": [
          "Nous acceptons toutes les modalités.",
          "Nous rejetons l’aide et son principe.",
          "Loin de rejeter l’aide, nous contestons son calendrier."
        ],
        "answers": [
          "Loin de rejeter l’aide, nous contestons son calendrier."
        ],
        "explanation": "Loin de excludes a mistaken interpretation."
      },
      {
        "id": "fr-c2-u06-language-q05",
        "sourceStepId": "c2-grammar-c2-g17",
        "prompt": "Complete: « Il approuve le projet sans pour ___ approuver son coût. »",
        "answers": [
          "autant"
        ],
        "explanation": "Sans pour autant limits the inference."
      },
      {
        "id": "fr-c2-u06-language-q06",
        "sourceStepId": "c2-grammar-c2-g18",
        "prompt": "« Le rapport n’a étudié que deux quartiers » means…",
        "options": [
          "Two neighbourhoods were excluded",
          "Only two neighbourhoods were studied",
          "No neighbourhood was studied"
        ],
        "answers": [
          "Only two neighbourhoods were studied"
        ],
        "explanation": "Ne…que is restrictive."
      },
      {
        "id": "fr-c2-u06-language-q07",
        "sourceStepId": "c2-grammar-c2-g16",
        "prompt": "Complete: « Quand bien même le modèle ___ fiable, il resterait contestable. » (être, conditional present)",
        "answers": [
          "serait"
        ],
        "explanation": "Quand bien même commonly takes conditional."
      },
      {
        "id": "fr-c2-u06-language-q08",
        "sourceStepId": "c2-grammar-c2-g17",
        "prompt": "Complete: « Si tant est que l’essai ___ pertinent, il mérite examen. » (être)",
        "answers": [
          "soit"
        ],
        "explanation": "Si tant est que triggers subjunctive."
      },
      {
        "id": "fr-c2-u06-language-q09",
        "sourceStepId": "c2-grammar-c2-g18",
        "prompt": "Which choice distinguishes projection from observed fact?",
        "options": [
          "Les hypothèses ne changent jamais.",
          "La hausse future a déjà été observée.",
          "Le scénario prévoit une hausse sous certaines hypothèses."
        ],
        "answers": [
          "Le scénario prévoit une hausse sous certaines hypothèses."
        ],
        "explanation": "Scenarios depend on explicit assumptions."
      },
      {
        "id": "fr-c2-u06-language-q10",
        "sourceStepId": "c2-grammar-c2-g16",
        "prompt": "Complete: « Même ___ le coût baisse, la procédure doit rester contrôlable. »",
        "answers": [
          "si"
        ],
        "explanation": "Même si expresses concession with an indicative clause."
      }
    ]
  },
  {
    "level": "C2",
    "unit": 7,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-c2-u07-source1-q1",
        "sourceStepId": "c2-reading-c2-r25",
        "context": "Une analyste rassemble trois études sur l’engagement des jeunes. La première mesure le vote, la deuxième le bénévolat et la dernière la présence aux réunions de quartier. Son premier texte affirme qu’elles démontrent toutes une baisse de l’engagement civique. Un collègue souligne que ces activités ne sont pas interchangeables et que les tranches d’âge étudiées diffèrent. L’analyste réécrit sa conclusion : la participation évolue de manière contrastée selon l’activité, sans qu’un déclin général soit établi. Elle précise aussi pourquoi elle a sélectionné ces études et quelles populations restent absentes. Le rapport devient moins spectaculaire, mais plus utile aux responsables qui doivent décider dans quels services publics investir.",
        "prompt": "A synthesis that erased its sources. What was invalid in the original synthesis?",
        "options": [
          "Writing for local planners",
          "Treating different forms of participation as interchangeable",
          "Using more than one study"
        ],
        "answers": [
          "Treating different forms of participation as interchangeable"
        ],
        "explanation": "Different outcomes and age groups were merged into one claim."
      },
      {
        "id": "fr-c2-u07-source1-q2",
        "sourceStepId": "c2-reading-c2-r25",
        "context": "Une analyste rassemble trois études sur l’engagement des jeunes. La première mesure le vote, la deuxième le bénévolat et la dernière la présence aux réunions de quartier. Son premier texte affirme qu’elles démontrent toutes une baisse de l’engagement civique. Un collègue souligne que ces activités ne sont pas interchangeables et que les tranches d’âge étudiées diffèrent. L’analyste réécrit sa conclusion : la participation évolue de manière contrastée selon l’activité, sans qu’un déclin général soit établi. Elle précise aussi pourquoi elle a sélectionné ces études et quelles populations restent absentes. Le rapport devient moins spectaculaire, mais plus utile aux responsables qui doivent décider dans quels services publics investir.",
        "prompt": "A synthesis that erased its sources. What does the revision retain?",
        "options": [
          "Activity-specific changes without claiming a general decline",
          "The conclusion that all studies are false",
          "A proven universal decline"
        ],
        "answers": [
          "Activity-specific changes without claiming a general decline"
        ],
        "explanation": "The conclusion is narrowed to what sources measure."
      },
      {
        "id": "fr-c2-u07-source1-q3",
        "sourceStepId": "c2-reading-c2-r25",
        "context": "Une analyste rassemble trois études sur l’engagement des jeunes. La première mesure le vote, la deuxième le bénévolat et la dernière la présence aux réunions de quartier. Son premier texte affirme qu’elles démontrent toutes une baisse de l’engagement civique. Un collègue souligne que ces activités ne sont pas interchangeables et que les tranches d’âge étudiées diffèrent. L’analyste réécrit sa conclusion : la participation évolue de manière contrastée selon l’activité, sans qu’un déclin général soit établi. Elle précise aussi pourquoi elle a sélectionné ces études et quelles populations restent absentes. Le rapport devient moins spectaculaire, mais plus utile aux responsables qui doivent décider dans quels services publics investir.",
        "prompt": "A synthesis that erased its sources. Why mention selection and missing populations?",
        "options": [
          "To replace analysis with footnotes",
          "To show that the author personally voted",
          "To make the synthesis’s limits auditable"
        ],
        "answers": [
          "To make the synthesis’s limits auditable"
        ],
        "explanation": "Source coverage determines the legitimacy of generalisation."
      },
      {
        "id": "fr-c2-u07-source1-q4",
        "sourceStepId": "c2-reading-c2-r25",
        "context": "Une analyste rassemble trois études sur l’engagement des jeunes. La première mesure le vote, la deuxième le bénévolat et la dernière la présence aux réunions de quartier. Son premier texte affirme qu’elles démontrent toutes une baisse de l’engagement civique. Un collègue souligne que ces activités ne sont pas interchangeables et que les tranches d’âge étudiées diffèrent. L’analyste réécrit sa conclusion : la participation évolue de manière contrastée selon l’activité, sans qu’un déclin général soit établi. Elle précise aussi pourquoi elle a sélectionné ces études et quelles populations restent absentes. Le rapport devient moins spectaculaire, mais plus utile aux responsables qui doivent décider dans quels services publics investir.",
        "prompt": "A synthesis that erased its sources. What is the benefit of the less dramatic claim?",
        "options": [
          "It eliminates the need for any future evidence",
          "It provides a better basis for targeted planning",
          "It guarantees that programmes will succeed"
        ],
        "answers": [
          "It provides a better basis for targeted planning"
        ],
        "explanation": "Specific evidence can inform specific decisions."
      },
      {
        "id": "fr-c2-u07-source2-q1",
        "sourceStepId": "c2-reading-c2-r26",
        "context": "Dans une conférence publique, un orateur déclare que le nouveau musée « donne enfin la parole à tous ». Certains visiteurs y entendent un éloge de la participation ; d’autres, une accusation implicite selon laquelle les anciennes institutions auraient volontairement réduit les communautés au silence. Au débat, l’orateur précise qu’il voulait saluer la présence nouvelle de témoignages rarement exposés, non prétendre que personne n’avait jamais été écouté auparavant. Cette correction importe : la formule initiale suggérait un verdict moral trop général sur ses prédécesseurs. L’orateur conserve son appréciation positive, tout en réduisant la portée historique de sa phrase. Le public peut alors débattre de la question de fond : le nouveau dispositif partage-t-il réellement l’autorité d’interprétation ?",
        "prompt": "An audience that hears two meanings. What made the initial claim ambiguous?",
        "options": [
          "The museum had no displayed objects",
          "The lecture had no question period",
          "It could imply that earlier institutions intentionally silenced people"
        ],
        "answers": [
          "It could imply that earlier institutions intentionally silenced people"
        ],
        "explanation": "“Finally” invites a strong judgment about the past."
      },
      {
        "id": "fr-c2-u07-source2-q2",
        "sourceStepId": "c2-reading-c2-r26",
        "context": "Dans une conférence publique, un orateur déclare que le nouveau musée « donne enfin la parole à tous ». Certains visiteurs y entendent un éloge de la participation ; d’autres, une accusation implicite selon laquelle les anciennes institutions auraient volontairement réduit les communautés au silence. Au débat, l’orateur précise qu’il voulait saluer la présence nouvelle de témoignages rarement exposés, non prétendre que personne n’avait jamais été écouté auparavant. Cette correction importe : la formule initiale suggérait un verdict moral trop général sur ses prédécesseurs. L’orateur conserve son appréciation positive, tout en réduisant la portée historique de sa phrase. Le public peut alors débattre de la question de fond : le nouveau dispositif partage-t-il réellement l’autorité d’interprétation ?",
        "prompt": "An audience that hears two meanings. How does the speaker revise the claim?",
        "options": [
          "By specifying previously underrepresented testimonies",
          "By withdrawing all support for participation",
          "By asserting that no one was ever heard"
        ],
        "answers": [
          "By specifying previously underrepresented testimonies"
        ],
        "explanation": "He narrows the claim about past institutional practice."
      },
      {
        "id": "fr-c2-u07-source2-q3",
        "sourceStepId": "c2-reading-c2-r26",
        "context": "Dans une conférence publique, un orateur déclare que le nouveau musée « donne enfin la parole à tous ». Certains visiteurs y entendent un éloge de la participation ; d’autres, une accusation implicite selon laquelle les anciennes institutions auraient volontairement réduit les communautés au silence. Au débat, l’orateur précise qu’il voulait saluer la présence nouvelle de témoignages rarement exposés, non prétendre que personne n’avait jamais été écouté auparavant. Cette correction importe : la formule initiale suggérait un verdict moral trop général sur ses prédécesseurs. L’orateur conserve son appréciation positive, tout en réduisant la portée historique de sa phrase. Le public peut alors débattre de la question de fond : le nouveau dispositif partage-t-il réellement l’autorité d’interprétation ?",
        "prompt": "An audience that hears two meanings. What substantive issue remains open?",
        "options": [
          "Whether interpretive authority is genuinely shared",
          "Whether the talk happened in French",
          "Whether the speaker owns the museum"
        ],
        "answers": [
          "Whether interpretive authority is genuinely shared"
        ],
        "explanation": "Correction of wording does not resolve institutional practice."
      },
      {
        "id": "fr-c2-u07-source2-q4",
        "sourceStepId": "c2-reading-c2-r26",
        "context": "Dans une conférence publique, un orateur déclare que le nouveau musée « donne enfin la parole à tous ». Certains visiteurs y entendent un éloge de la participation ; d’autres, une accusation implicite selon laquelle les anciennes institutions auraient volontairement réduit les communautés au silence. Au débat, l’orateur précise qu’il voulait saluer la présence nouvelle de témoignages rarement exposés, non prétendre que personne n’avait jamais été écouté auparavant. Cette correction importe : la formule initiale suggérait un verdict moral trop général sur ses prédécesseurs. L’orateur conserve son appréciation positive, tout en réduisant la portée historique de sa phrase. Le public peut alors débattre de la question de fond : le nouveau dispositif partage-t-il réellement l’autorité d’interprétation ?",
        "prompt": "An audience that hears two meanings. What does the revised statement preserve?",
        "options": [
          "Absolute condemnation of predecessors",
          "Qualified praise",
          "A claim of universal agreement"
        ],
        "answers": [
          "Qualified praise"
        ],
        "explanation": "The speaker remains positive while reducing overstatement."
      },
      {
        "id": "fr-c2-u07-language-q01",
        "sourceStepId": "c2-grammar-c2-g19",
        "prompt": "In « Ils ont modifié l’échantillon ; ce faisant, ils ont changé la question », what is the relation?",
        "options": [
          "The second claim follows from the action in the first",
          "The second claim contradicts the chronology",
          "Two unrelated events are juxtaposed"
        ],
        "answers": [
          "The second claim follows from the action in the first"
        ],
        "explanation": "Ce faisant resumes the previous action."
      },
      {
        "id": "fr-c2-u07-language-q02",
        "sourceStepId": "c2-grammar-c2-g20",
        "prompt": "Complete: « Les sources sont incompatibles, d’___ la prudence de la conclusion. »",
        "answers": [
          "où"
        ],
        "explanation": "D’où introduces a consequence."
      },
      {
        "id": "fr-c2-u07-language-q03",
        "sourceStepId": "c2-grammar-c2-g21",
        "prompt": "Which synthesis avoids false consensus?",
        "options": [
          "Les sources partagent un constat, mais divergent sur ses causes.",
          "Toutes les sources disent exactement la même chose.",
          "Aucun désaccord ne mérite mention."
        ],
        "answers": [
          "Les sources partagent un constat, mais divergent sur ses causes."
        ],
        "explanation": "An honest synthesis tracks both convergence and divergence."
      },
      {
        "id": "fr-c2-u07-language-q04",
        "sourceStepId": "c2-grammar-c2-g19",
        "prompt": "Complete: « Tout en ___ la critique, nous défendons le projet. » (entendre, present participle)",
        "answers": [
          "entendant"
        ],
        "explanation": "Tout en + present participle."
      },
      {
        "id": "fr-c2-u07-language-q05",
        "sourceStepId": "c2-grammar-c2-g20",
        "prompt": "Complete: « Quoique cette version ___ séduisante, elle efface une nuance. » (être)",
        "answers": [
          "soit"
        ],
        "explanation": "Quoique + subjunctive."
      },
      {
        "id": "fr-c2-u07-language-q06",
        "sourceStepId": "c2-grammar-c2-g21",
        "prompt": "Choose the detached participle with correct agreement.",
        "options": [
          "Les archives relus, la note fut corrigée.",
          "Les archives relu, la note fut corrigée.",
          "Les archives relues, la note fut corrigée."
        ],
        "answers": [
          "Les archives relues, la note fut corrigée."
        ],
        "explanation": "Relues agrees with feminine plural archives."
      },
      {
        "id": "fr-c2-u07-language-q07",
        "sourceStepId": "c2-grammar-c2-g19",
        "prompt": "« Ce résultat n’est pas sans intérêt » uses which rhetorical figure?",
        "options": [
          "Hyperbole",
          "Anaphora",
          "Litotes"
        ],
        "answers": [
          "Litotes"
        ],
        "explanation": "An understated evaluation by negating its opposite."
      },
      {
        "id": "fr-c2-u07-language-q08",
        "sourceStepId": "c2-grammar-c2-g20",
        "prompt": "Complete: « Il n’est pas exclu que la conclusion ___ revue. » (être, subjunctive present)",
        "answers": [
          "soit"
        ],
        "explanation": "Subjunctive after possibility expressed negatively."
      },
      {
        "id": "fr-c2-u07-language-q09",
        "sourceStepId": "c2-grammar-c2-g21",
        "prompt": "« Qui pourrait sérieusement le nier ? » in an editorial is primarily…",
        "options": [
          "a request for a list of names",
          "a rhetorical challenge",
          "a neutral survey question"
        ],
        "answers": [
          "a rhetorical challenge"
        ],
        "explanation": "The question presupposes a stance."
      },
      {
        "id": "fr-c2-u07-language-q10",
        "sourceStepId": "c2-grammar-c2-g19",
        "prompt": "What should a C2 reformulation preserve above all?",
        "options": [
          "Only the source’s approximate topic",
          "The source’s scope, stance and degree of certainty",
          "The most forceful words regardless of evidence"
        ],
        "answers": [
          "The source’s scope, stance and degree of certainty"
        ],
        "explanation": "Fair mediation preserves nuance and evidential status."
      }
    ]
  }
];
