import type { UnitExam } from '../../../types/exams';

export const unitExams: UnitExam[] = [
  {
    "level": "A1",
    "unit": 1,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-a1-u01-q01",
        "sourceStepId": "a1-reading-a1-r01",
        "prompt": "Who says she is English?",
        "answers": [
          "Lina"
        ],
        "explanation": "The excerpt identifies the requested detail: Oui. Je suis anglaise.",
        "context": "LINA: Bonjour, madame. Je suis Lina. Et vous ?\nCLAIRE: Bonjour ! Moi, je suis Claire. Vous êtes nouvelle ici ?\nLINA: Oui. Je suis anglaise. Et lui, c’est mon ami Sami. Il est marocain.\nCLAIRE: Enchantée ! Nous sommes les bénévoles du centre. Voici Ana et Paul. Ils sont français.\nLINA: Merci, Claire. Le centre est très agréable.\nCLAIRE: Bienvenue, Lina et Sami !",
        "options": [
          "Lina",
          "Claire",
          "Ana"
        ]
      },
      {
        "id": "fr-a1-u01-q02",
        "sourceStepId": "a1-reading-a1-r02",
        "prompt": "In which city does Awa live?",
        "answers": [
          "Rennes"
        ],
        "explanation": "The excerpt identifies the requested detail: Ville : Rennes.",
        "context": "ATELIER DE FRANÇAIS — FICHE D’INSCRIPTION\nNom : Diallo. Prénom : Awa. Âge : vingt-trois ans. Nationalité : sénégalaise. Ville : Rennes.\n— Bonjour, Awa. Vous avez une adresse électronique ?\n— Oui, j’ai une adresse : awa@example.fr.\n— Et un numéro de téléphone ?\n— Oui : zéro six, douze, trente, quarante, cinquante.\n— Très bien. Vous avez votre carte ?\n— Oui, la voici. Merci !",
        "options": [
          "Lille",
          "Rennes",
          "Nantes"
        ]
      },
      {
        "id": "fr-a1-u01-q03",
        "sourceStepId": "a1-reading-a1-r03",
        "prompt": "At what time do lessons start?",
        "answers": [
          "09:00"
        ],
        "explanation": "The excerpt identifies the requested detail: Les cours commencent à neuf heures.",
        "context": "BIENVENUE DANS LA SALLE 4\nSur la table : un dictionnaire et une feuille. Près de la fenêtre : des livres et des stylos.\nLe professeur est dans la salle. Les étudiants sont à la porte.\nMerci de prendre une feuille. Les cours commencent à neuf heures.\nUne question ? Le professeur est disponible après le cours.\nBonne journée et bon travail !",
        "options": [
          "10:00",
          "14:00",
          "09:00"
        ]
      },
      {
        "id": "fr-a1-u01-q04",
        "sourceStepId": "a1-reading-a1-r04",
        "prompt": "How old is Ben?",
        "answers": [
          "20"
        ],
        "explanation": "The excerpt identifies the requested detail: J’ai vingt ans et j’habite à Lille.",
        "context": "Salut Maya !\nJe suis Ben, le nouvel étudiant du cours de français. J’ai vingt ans et j’habite à Lille. Ma sœur est aussi étudiante, mais elle habite à Lyon.\nLe cours est intéressant. Il y a dix personnes dans notre groupe. Le professeur s’appelle Olivier.\nTu es libre vendredi après le cours ? Nous pouvons prendre un café.\nÀ bientôt,\nBen",
        "options": [
          "20",
          "23",
          "18"
        ]
      },
      {
        "id": "fr-a1-u01-q05",
        "sourceStepId": "a1-reading-vocab-a1-r01",
        "prompt": "In the text, what does « le centre » mean?",
        "answers": [
          "centre"
        ],
        "explanation": "The contextual French expression « le centre » has the meaning “centre”.",
        "options": [
          "volunteer",
          "centre",
          "new (feminine)"
        ],
        "context": "LINA: Bonjour, madame. Je suis Lina. Et vous ?\nCLAIRE: Bonjour ! Moi, je suis Claire. Vous êtes nouvelle ici ?\nLINA: Oui. Je suis anglaise. Et lui, c’est mon ami Sami. Il est marocain.\nCLAIRE: Enchantée ! Nous sommes les bénévoles du centre. Voici Ana et Paul. Ils sont français.\nLINA: Merci, Claire. Le centre est très agréable.\nCLAIRE: Bienvenue, Lina et Sami !"
      },
      {
        "id": "fr-a1-u01-q06",
        "sourceStepId": "a1-reading-vocab-a1-r02",
        "prompt": "In the text, what does « le prénom » mean?",
        "answers": [
          "first name"
        ],
        "explanation": "The contextual French expression « le prénom » has the meaning “first name”.",
        "options": [
          "form",
          "email address",
          "first name"
        ],
        "context": "ATELIER DE FRANÇAIS — FICHE D’INSCRIPTION\nNom : Diallo. Prénom : Awa. Âge : vingt-trois ans. Nationalité : sénégalaise. Ville : Rennes.\n— Bonjour, Awa. Vous avez une adresse électronique ?\n— Oui, j’ai une adresse : awa@example.fr.\n— Et un numéro de téléphone ?\n— Oui : zéro six, douze, trente, quarante, cinquante.\n— Très bien. Vous avez votre carte ?\n— Oui, la voici. Merci !"
      },
      {
        "id": "fr-a1-u01-q07",
        "sourceStepId": "a1-reading-vocab-a1-r03",
        "prompt": "In the text, what does « un dictionnaire » mean?",
        "answers": [
          "dictionary"
        ],
        "explanation": "The contextual French expression « un dictionnaire » has the meaning “dictionary”.",
        "options": [
          "dictionary",
          "room",
          "sheet of paper"
        ],
        "context": "BIENVENUE DANS LA SALLE 4\nSur la table : un dictionnaire et une feuille. Près de la fenêtre : des livres et des stylos.\nLe professeur est dans la salle. Les étudiants sont à la porte.\nMerci de prendre une feuille. Les cours commencent à neuf heures.\nUne question ? Le professeur est disponible après le cours.\nBonne journée et bon travail !"
      },
      {
        "id": "fr-a1-u01-q08",
        "sourceStepId": "a1-vocab-a1-first-contact",
        "prompt": "Complete the classroom question in French: « ___ “window” en français ? »",
        "answers": [
          "comment dit-on",
          "comment est-ce qu’on dit",
          "comment on dit"
        ],
        "explanation": "Comment dit-on… ? is a standard way to ask how to say a word. Comment est-ce qu’on dit… ? and the informal Comment on dit… ? also work."
      },
      {
        "id": "fr-a1-u01-q09",
        "sourceStepId": "a1-vocab-a1-numbers",
        "prompt": "Write the French expression for “one hundred”.",
        "answers": [
          "cent"
        ],
        "explanation": "A suitable A1 response is « cent »."
      },
      {
        "id": "fr-a1-u01-q10",
        "sourceStepId": "a1-grammar-a1-g01",
        "prompt": "Which sentence follows standard written French when identifying several people?",
        "answers": [
          "Ce sont mes amis."
        ],
        "explanation": "Use ce sont before the plural noun phrase mes amis in standard written French.",
        "options": [
          "C’est mes amis.",
          "Ce sont mes amis.",
          "Il sont mes amis."
        ]
      },
      {
        "id": "fr-a1-u01-q11",
        "sourceStepId": "a1-grammar-a1-g02",
        "prompt": "Choose the correct age expression for Léa.",
        "answers": [
          "Léa a vingt ans."
        ],
        "explanation": "This choice follows the rule taught in Avoir, age and contact details.",
        "options": [
          "Léa est vingt ans.",
          "Léa avoir vingt ans.",
          "Léa a vingt ans."
        ]
      },
      {
        "id": "fr-a1-u01-q12",
        "sourceStepId": "a1-grammar-a1-g03",
        "prompt": "Which indefinite article goes before « dictionnaire »?",
        "answers": [
          "un"
        ],
        "explanation": "Dictionnaire is masculine singular, so use un.",
        "options": [
          "un",
          "une",
          "la"
        ]
      },
      {
        "id": "fr-a1-u01-q13",
        "sourceStepId": "a1-verb-etre",
        "prompt": "« Nous ___ de Belgique. »",
        "answers": [
          "sommes"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "êtes",
          "sommes",
          "sont"
        ]
      },
      {
        "id": "fr-a1-u01-q14",
        "sourceStepId": "a1-verb-avoir",
        "prompt": "« J’___ vingt-quatre ans. »",
        "answers": [
          "ai"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "a",
          "as",
          "ai"
        ]
      },
      {
        "id": "fr-a1-u01-q15",
        "sourceStepId": "a1-phrases-a1-phrases-u1",
        "prompt": "Which question would politely ask for a stranger’s first name?",
        "answers": [
          "Quel est votre prénom ?"
        ],
        "explanation": "This formula matches the social situation and appropriate level of politeness.",
        "options": [
          "Quel est votre prénom ?",
          "Toi, nom ?",
          "Je suis ton prénom."
        ]
      },
      {
        "id": "fr-a1-u01-q16",
        "sourceStepId": "a1-grammar-a1-g03",
        "prompt": "Which short description is written correctly?",
        "answers": [
          "Les étudiants sont français."
        ],
        "explanation": "Only the keyed choice has the required French agreement, ordering and verb form.",
        "options": [
          "Les étudiant est français.",
          "Les étudiants sont français.",
          "Les étudiants est françaises."
        ]
      }
    ]
  },
  {
    "level": "A1",
    "unit": 2,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-a1-u02-q01",
        "sourceStepId": "a1-reading-a1-r05",
        "prompt": "Where does Nadia work?",
        "answers": [
          "at the library"
        ],
        "explanation": "The excerpt identifies the requested detail: Elle travaille à la bibliothèque",
        "context": "À l’association, Nadia parle français et arabe. Elle travaille à la bibliothèque et elle aide les nouveaux étudiants.\nLuc et Emma habitent à Nantes. Luc étudie l’histoire. Emma prépare des repas pour les voisins.\nLe samedi, ils organisent un atelier. Nadia explique les activités, Luc apporte les livres et Emma accueille les personnes.\nTous les trois aiment rencontrer de nouvelles personnes.",
        "options": [
          "at the hospital",
          "at a café",
          "at the library"
        ]
      },
      {
        "id": "fr-a1-u02-q02",
        "sourceStepId": "a1-reading-a1-r06",
        "prompt": "Where are the keys?",
        "answers": [
          "on the table"
        ],
        "explanation": "The excerpt identifies the requested detail: tes clés sont sur la table",
        "context": "LÉO : Salut ! Mon sac est chez toi, Inès ?\nINÈS : Oui, ton sac est dans ma chambre. Et tes clés sont sur la table.\nLÉO : Merci ! Notre mère cherche aussi son téléphone.\nINÈS : Son téléphone est dans le salon. Nos parents arrivent à six heures.\nLÉO : Parfait. Je passe après mon travail.\nINÈS : À tout à l’heure !",
        "options": [
          "on the table",
          "in the garden",
          "at school"
        ]
      },
      {
        "id": "fr-a1-u02-q03",
        "sourceStepId": "a1-reading-a1-r07",
        "prompt": "On which floor does Farah live?",
        "answers": [
          "the first floor"
        ],
        "explanation": "The excerpt identifies the requested detail: Au premier étage, Farah est une jeune photographe.",
        "context": "Dans notre immeuble, il y a des voisins très différents.\nAu premier étage, Farah est une jeune photographe. Elle est curieuse et souriante. Elle porte souvent une veste bleue.\nAu deuxième étage, Hugo est un grand monsieur calme. Il travaille dans une petite librairie.\nAu troisième étage, les deux étudiantes sont sportives. Elles ont un petit chien blanc.\nTout le monde se retrouve dans la cour le dimanche.",
        "options": [
          "the second floor",
          "the first floor",
          "the third floor"
        ]
      },
      {
        "id": "fr-a1-u02-q04",
        "sourceStepId": "a1-reading-a1-r08",
        "prompt": "In which city does Daniel live?",
        "answers": [
          "Angers"
        ],
        "explanation": "The excerpt identifies the requested detail: j’habite à Angers",
        "context": "RECHERCHE : PARTENAIRE POUR PARLER FRANÇAIS\nJe suis Daniel. Je suis canadien et j’habite à Angers. Je parle anglais et un peu français.\nJ’aime les promenades et les films. Je cherche une personne patiente pour parler une heure par semaine.\nMa compagne parle aussi français. Nous aimons recevoir des amis le dimanche.\nÉcrivez-moi un message si vous êtes disponible le mercredi.",
        "options": [
          "Nantes",
          "Rennes",
          "Angers"
        ]
      },
      {
        "id": "fr-a1-u02-q05",
        "sourceStepId": "a1-reading-vocab-a1-r05",
        "prompt": "In the text, what does « une bibliothèque » mean?",
        "answers": [
          "library"
        ],
        "explanation": "The contextual French expression « une bibliothèque » has the meaning “library”.",
        "options": [
          "library",
          "association",
          "neighbour"
        ],
        "context": "À l’association, Nadia parle français et arabe. Elle travaille à la bibliothèque et elle aide les nouveaux étudiants.\nLuc et Emma habitent à Nantes. Luc étudie l’histoire. Emma prépare des repas pour les voisins.\nLe samedi, ils organisent un atelier. Nadia explique les activités, Luc apporte les livres et Emma accueille les personnes.\nTous les trois aiment rencontrer de nouvelles personnes."
      },
      {
        "id": "fr-a1-u02-q06",
        "sourceStepId": "a1-reading-vocab-a1-r06",
        "prompt": "In the text, what does « une clé » mean?",
        "answers": [
          "key"
        ],
        "explanation": "The contextual French expression « une clé » has the meaning “key”.",
        "options": [
          "bag",
          "key",
          "phone"
        ],
        "context": "LÉO : Salut ! Mon sac est chez toi, Inès ?\nINÈS : Oui, ton sac est dans ma chambre. Et tes clés sont sur la table.\nLÉO : Merci ! Notre mère cherche aussi son téléphone.\nINÈS : Son téléphone est dans le salon. Nos parents arrivent à six heures.\nLÉO : Parfait. Je passe après mon travail.\nINÈS : À tout à l’heure !"
      },
      {
        "id": "fr-a1-u02-q07",
        "sourceStepId": "a1-reading-vocab-a1-r07",
        "prompt": "In the text, what does « un étage » mean?",
        "answers": [
          "floor"
        ],
        "explanation": "The contextual French expression « un étage » has the meaning “floor”.",
        "options": [
          "apartment building",
          "smiling (feminine)",
          "floor"
        ],
        "context": "Dans notre immeuble, il y a des voisins très différents.\nAu premier étage, Farah est une jeune photographe. Elle est curieuse et souriante. Elle porte souvent une veste bleue.\nAu deuxième étage, Hugo est un grand monsieur calme. Il travaille dans une petite librairie.\nAu troisième étage, les deux étudiantes sont sportives. Elles ont un petit chien blanc.\nTout le monde se retrouve dans la cour le dimanche."
      },
      {
        "id": "fr-a1-u02-q08",
        "sourceStepId": "a1-vocab-a1-family-relations",
        "prompt": "Write “grandfather” in French, with or without the definite article.",
        "answers": [
          "le grand-père",
          "grand-père"
        ],
        "explanation": "A suitable A1 response is « le grand-père »."
      },
      {
        "id": "fr-a1-u02-q09",
        "sourceStepId": "a1-vocab-a1-occupations",
        "prompt": "Write the French word for “a lesson” using the noun that begins with l.",
        "answers": [
          "une leçon"
        ],
        "explanation": "A suitable A1 response is « une leçon »."
      },
      {
        "id": "fr-a1-u02-q10",
        "sourceStepId": "a1-grammar-a1-g04",
        "prompt": "Choose the correct present form: « Vous ___ espagnol. »",
        "answers": [
          "parlez"
        ],
        "explanation": "This choice follows the rule taught in Regular -er verbs in the present.",
        "options": [
          "parlez",
          "parlons",
          "parlent"
        ]
      },
      {
        "id": "fr-a1-u02-q11",
        "sourceStepId": "a1-grammar-a1-g05",
        "prompt": "Which means “their house”?",
        "answers": [
          "leur maison"
        ],
        "explanation": "This choice follows the rule taught in Possessive determiners.",
        "options": [
          "leurs maison",
          "leur maison",
          "sa maisons"
        ]
      },
      {
        "id": "fr-a1-u02-q12",
        "sourceStepId": "a1-grammar-a1-g06",
        "prompt": "Choose the correct noun phrase.",
        "answers": [
          "une voiture blanche"
        ],
        "explanation": "This choice follows the rule taught in Adjective agreement and position.",
        "options": [
          "une voiture blanc",
          "un voiture blanche",
          "une voiture blanche"
        ]
      },
      {
        "id": "fr-a1-u02-q13",
        "sourceStepId": "a1-verb-parler",
        "prompt": "« Tu ___ anglais ? »",
        "answers": [
          "parles"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "parles",
          "parle",
          "parlez"
        ]
      },
      {
        "id": "fr-a1-u02-q14",
        "sourceStepId": "a1-verb-parler",
        "prompt": "« Elles ___ français au travail. » (parler)",
        "answers": [
          "parlent"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "parlez",
          "parlent",
          "parle"
        ]
      },
      {
        "id": "fr-a1-u02-q15",
        "sourceStepId": "a1-phrases-a1-phrases-u2",
        "prompt": "Which phrase introduces a friend?",
        "answers": [
          "Voici mon amie."
        ],
        "explanation": "This formula matches the social situation and appropriate level of politeness.",
        "options": [
          "Je suis mon amie.",
          "Il y a mon parler.",
          "Voici mon amie."
        ]
      },
      {
        "id": "fr-a1-u02-q16",
        "sourceStepId": "a1-grammar-a1-g06",
        "prompt": "Which is a grammatical sentence?",
        "answers": [
          "Mon frère est sportif."
        ],
        "explanation": "Only the keyed choice has the required French agreement, ordering and verb form.",
        "options": [
          "Mon frère est sportif.",
          "Ma frère est sportif.",
          "Mon frère est sportive."
        ]
      }
    ]
  },
  {
    "level": "A1",
    "unit": 3,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-a1-u03-q01",
        "sourceStepId": "a1-reading-a1-r09",
        "prompt": "When is the drawing workshop?",
        "answers": [
          "10:15"
        ],
        "explanation": "The excerpt identifies the requested detail: 10 h 15 : atelier de dessin.",
        "context": "CENTRE CULTUREL — MERCREDI\n09 h 00 : accueil des familles.\n10 h 15 : atelier de dessin.\n12 h 30 : pause déjeuner.\n14 h 00 : conversation en français.\n16 h 45 : musique pour enfants.\nLe centre est ouvert du lundi au vendredi. Il est fermé le samedi et le dimanche.\nPour les inscriptions, téléphonez avant dix-sept heures.",
        "options": [
          "09:00",
          "10:15",
          "16:45"
        ]
      },
      {
        "id": "fr-a1-u03-q02",
        "sourceStepId": "a1-reading-a1-r10",
        "prompt": "When do Julie and Rémi agree to meet?",
        "answers": [
          "15:00"
        ],
        "explanation": "The excerpt identifies the requested detail: Et à quinze heures ? — Oui, parfait !",
        "context": "JULIE : Bonjour Rémi ! Tu travailles jeudi ?\nRÉMI : Non, je ne travaille pas jeudi, mais je ne suis pas libre le matin.\nJULIE : Tu veux déjeuner à midi ?\nRÉMI : Désolé, je ne peux pas. Je garde ma nièce jusqu’à treize heures.\nJULIE : Et à quinze heures ?\nRÉMI : Oui, parfait ! Nous pouvons nous retrouver devant le musée.\nJULIE : D’accord, à jeudi !",
        "options": [
          "12:00",
          "13:00",
          "15:00"
        ]
      },
      {
        "id": "fr-a1-u03-q03",
        "sourceStepId": "a1-reading-a1-r11",
        "prompt": "At what time does the daughter wake up?",
        "answers": [
          "07:30"
        ],
        "explanation": "The excerpt identifies the requested detail: Elle se réveille à sept heures et demie.",
        "context": "— Vous vous levez à quelle heure ?\n— Je me lève à sept heures. Je me lave, puis je m’habille.\n— Vous prenez votre petit-déjeuner ?\n— Oui, je prends du pain et du lait. À huit heures, je pars au travail.\n— Et votre fille ?\n— Elle se réveille à sept heures et demie. Elle se prépare pour l’école. Nous sortons ensemble.\n— Et le soir ?\n— Je me couche vers vingt-deux heures.",
        "options": [
          "07:30",
          "07:00",
          "08:30"
        ]
      },
      {
        "id": "fr-a1-u03-q04",
        "sourceStepId": "a1-reading-a1-r12",
        "prompt": "At what time does Noé start work?",
        "answers": [
          "06:00"
        ],
        "explanation": "The excerpt identifies the requested detail: Il commence tôt, à six heures.",
        "context": "LA JOURNÉE D’ALMA\nLe matin, Alma étudie à la maison. Elle commence à huit heures trente. Elle déjeune à midi et travaille dans un magasin l’après-midi. Elle ne travaille pas le lundi.\nLA JOURNÉE DE NOÉ\nNoé est cuisinier. Il commence tôt, à six heures. Il fait une pause à dix heures. Il finit à quatorze heures et rentre chez lui à quinze heures.\nLe soir, Alma et Noé se retrouvent pour dîner.",
        "options": [
          "08:30",
          "06:00",
          "14:00"
        ]
      },
      {
        "id": "fr-a1-u03-q05",
        "sourceStepId": "a1-reading-vocab-a1-r09",
        "prompt": "In the text, what does « le dessin » mean?",
        "answers": [
          "drawing"
        ],
        "explanation": "The contextual French expression « le dessin » has the meaning “drawing”.",
        "options": [
          "reception / welcome",
          "break",
          "drawing"
        ],
        "context": "CENTRE CULTUREL — MERCREDI\n09 h 00 : accueil des familles.\n10 h 15 : atelier de dessin.\n12 h 30 : pause déjeuner.\n14 h 00 : conversation en français.\n16 h 45 : musique pour enfants.\nLe centre est ouvert du lundi au vendredi. Il est fermé le samedi et le dimanche.\nPour les inscriptions, téléphonez avant dix-sept heures."
      },
      {
        "id": "fr-a1-u03-q06",
        "sourceStepId": "a1-reading-vocab-a1-r10",
        "prompt": "In the text, what does « une nièce » mean?",
        "answers": [
          "niece"
        ],
        "explanation": "The contextual French expression « une nièce » has the meaning “niece”.",
        "options": [
          "niece",
          "sorry",
          "museum"
        ],
        "context": "JULIE : Bonjour Rémi ! Tu travailles jeudi ?\nRÉMI : Non, je ne travaille pas jeudi, mais je ne suis pas libre le matin.\nJULIE : Tu veux déjeuner à midi ?\nRÉMI : Désolé, je ne peux pas. Je garde ma nièce jusqu’à treize heures.\nJULIE : Et à quinze heures ?\nRÉMI : Oui, parfait ! Nous pouvons nous retrouver devant le musée.\nJULIE : D’accord, à jeudi !"
      },
      {
        "id": "fr-a1-u03-q07",
        "sourceStepId": "a1-reading-vocab-a1-r11",
        "prompt": "In the text, what does « se laver » mean?",
        "answers": [
          "to wash oneself"
        ],
        "explanation": "The contextual French expression « se laver » has the meaning “to wash oneself”.",
        "options": [
          "to get up",
          "to wash oneself",
          "to get dressed"
        ],
        "context": "— Vous vous levez à quelle heure ?\n— Je me lève à sept heures. Je me lave, puis je m’habille.\n— Vous prenez votre petit-déjeuner ?\n— Oui, je prends du pain et du lait. À huit heures, je pars au travail.\n— Et votre fille ?\n— Elle se réveille à sept heures et demie. Elle se prépare pour l’école. Nous sortons ensemble.\n— Et le soir ?\n— Je me couche vers vingt-deux heures."
      },
      {
        "id": "fr-a1-u03-q08",
        "sourceStepId": "a1-vocab-a1-calendar",
        "prompt": "Write the French expression for “a year”.",
        "answers": [
          "une année",
          "un an"
        ],
        "explanation": "Une année and un an can both mean “a year”."
      },
      {
        "id": "fr-a1-u03-q09",
        "sourceStepId": "a1-vocab-a1-time-frequency",
        "prompt": "Write the French expression for “midnight”.",
        "answers": [
          "minuit"
        ],
        "explanation": "A suitable A1 response is « minuit »."
      },
      {
        "id": "fr-a1-u03-q10",
        "sourceStepId": "a1-grammar-a1-g07",
        "prompt": "Which correctly says “at 6:30”?",
        "answers": [
          "à six heures et demie"
        ],
        "explanation": "This choice follows the rule taught in Dates, times and schedules.",
        "options": [
          "à six heures moins demie",
          "dans six heures et demie",
          "à six heures et demie"
        ]
      },
      {
        "id": "fr-a1-u03-q11",
        "sourceStepId": "a1-grammar-a1-g08",
        "prompt": "Choose the standard written negative.",
        "answers": [
          "Elle ne part pas le mardi."
        ],
        "explanation": "This choice follows the rule taught in Present-tense negation.",
        "options": [
          "Elle ne part pas le mardi.",
          "Elle pas part le mardi.",
          "Elle ne pas part le mardi."
        ]
      },
      {
        "id": "fr-a1-u03-q12",
        "sourceStepId": "a1-grammar-a1-g09",
        "prompt": "Which says “We get ready”?",
        "answers": [
          "Nous nous préparons."
        ],
        "explanation": "This choice follows the rule taught in Daily routines with pronominal verbs.",
        "options": [
          "Nous me préparons.",
          "Nous nous préparons.",
          "Nous se préparons."
        ]
      },
      {
        "id": "fr-a1-u03-q13",
        "sourceStepId": "a1-verb-faire",
        "prompt": "« Nous ___ un gâteau. » (faire)",
        "answers": [
          "faisons"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "font",
          "faites",
          "faisons"
        ]
      },
      {
        "id": "fr-a1-u03-q14",
        "sourceStepId": "a1-verb-prendre",
        "prompt": "« Elle ___ le bus chaque matin. » (prendre)",
        "answers": [
          "prend"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "prend",
          "prenons",
          "prenez"
        ]
      },
      {
        "id": "fr-a1-u03-q15",
        "sourceStepId": "a1-phrases-a1-phrases-u3",
        "prompt": "How can you politely confirm a proposed appointment?",
        "answers": [
          "Ça me va."
        ],
        "explanation": "This formula matches the social situation and appropriate level of politeness.",
        "options": [
          "Pas du tout demain.",
          "Ça me va.",
          "Je ne suis pas un rendez-vous."
        ]
      },
      {
        "id": "fr-a1-u03-q16",
        "sourceStepId": "a1-grammar-a1-g09",
        "prompt": "Choose the correct reflexive negative.",
        "answers": [
          "Je ne me lève pas tard."
        ],
        "explanation": "Only the keyed choice has the required French agreement, ordering and verb form.",
        "options": [
          "Je ne lève me pas tard.",
          "Je me ne lève pas tard.",
          "Je ne me lève pas tard."
        ]
      }
    ]
  },
  {
    "level": "A1",
    "unit": 4,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-a1-u04-q01",
        "sourceStepId": "a1-reading-a1-r13",
        "prompt": "How much is the monthly rent?",
        "answers": [
          "520 euros"
        ],
        "explanation": "The excerpt identifies the requested detail: Loyer : 520 euros par mois.",
        "context": "À LOUER — PETIT STUDIO À TOULOUSE\nIl y a une grande pièce avec une table et deux chaises. Il y a aussi une cuisine, une salle de bains et un balcon.\nLe logement est calme. La fenêtre donne sur un jardin.\nIl n’y a pas de parking, mais il y a un arrêt de bus à cinq minutes.\nLoyer : 520 euros par mois. Pour visiter, appelez Mme Perrin.",
        "options": [
          "520 euros",
          "420 euros",
          "620 euros"
        ]
      },
      {
        "id": "fr-a1-u04-q02",
        "sourceStepId": "a1-reading-a1-r14",
        "prompt": "Where is the laundry room?",
        "answers": [
          "on the ground floor"
        ],
        "explanation": "The excerpt identifies the requested detail: Au rez-de-chaussée, il y a une laverie",
        "context": "RÉSIDENCE DES TILLEULS — GUIDE DES VISITEURS\nAu rez-de-chaussée, il y a une laverie à côté de la réception.\nAu premier étage, la salle commune est en face de l’ascenseur.\nAu deuxième étage, une terrasse est au-dessus de la laverie.\nLe local à vélos est derrière le bâtiment.\nPour aller au jardin, passez devant la réception puis tournez à gauche.",
        "options": [
          "on the second floor",
          "on the ground floor",
          "behind the building"
        ]
      },
      {
        "id": "fr-a1-u04-q03",
        "sourceStepId": "a1-reading-a1-r15",
        "prompt": "Which tram serves the media library?",
        "answers": [
          "tram A"
        ],
        "explanation": "Louis says that tram A stops in front of the media library.",
        "context": "SARA : Tu sais où est la médiathèque ?\nLOUIS : Oui. Elle est près de la mairie.\nSARA : Est-ce qu’il y a un arrêt de tram devant ?\nLOUIS : Oui, le tram A s’arrête devant la médiathèque.\nSARA : Je prends quelle rue ?\nLOUIS : La rue Victor-Hugo. Tu continues tout droit, puis tu tournes à droite.\nSARA : Merci ! Et quel est le numéro du bâtiment ?\nLOUIS : C’est le douze.",
        "options": [
          "tram B",
          "tram C",
          "tram A"
        ]
      },
      {
        "id": "fr-a1-u04-q04",
        "sourceStepId": "a1-reading-a1-r16",
        "prompt": "Where is the post office?",
        "answers": [
          "between the pharmacy and cinema"
        ],
        "explanation": "The excerpt identifies the requested detail: La poste est entre la pharmacie et le cinéma.",
        "context": "BIENVENUE À LA ROCHELLE\nDans le quartier de la gare, il y a une boulangerie, un petit marché et plusieurs cafés.\nLa poste est entre la pharmacie et le cinéma. Le parc est à dix minutes à pied.\nVous cherchez un restaurant tranquille ? Le restaurant du port ouvre à midi.\nPour les enfants, le jardin public est gratuit.\nLe samedi, un marché de livres se tient près du musée.",
        "options": [
          "between the pharmacy and cinema",
          "behind the train station",
          "next to the library"
        ]
      },
      {
        "id": "fr-a1-u04-q05",
        "sourceStepId": "a1-reading-vocab-a1-r13",
        "prompt": "In the text, what does « une chaise » mean?",
        "answers": [
          "chair"
        ],
        "explanation": "The contextual French expression « une chaise » has the meaning “chair”.",
        "options": [
          "studio apartment",
          "chair",
          "balcony"
        ],
        "context": "À LOUER — PETIT STUDIO À TOULOUSE\nIl y a une grande pièce avec une table et deux chaises. Il y a aussi une cuisine, une salle de bains et un balcon.\nLe logement est calme. La fenêtre donne sur un jardin.\nIl n’y a pas de parking, mais il y a un arrêt de bus à cinq minutes.\nLoyer : 520 euros par mois. Pour visiter, appelez Mme Perrin."
      },
      {
        "id": "fr-a1-u04-q06",
        "sourceStepId": "a1-reading-vocab-a1-r14",
        "prompt": "In the text, what does « une réception » mean?",
        "answers": [
          "reception desk"
        ],
        "explanation": "The contextual French expression « une réception » has the meaning “reception desk”.",
        "options": [
          "laundry room",
          "lift / elevator",
          "reception desk"
        ],
        "context": "RÉSIDENCE DES TILLEULS — GUIDE DES VISITEURS\nAu rez-de-chaussée, il y a une laverie à côté de la réception.\nAu premier étage, la salle commune est en face de l’ascenseur.\nAu deuxième étage, une terrasse est au-dessus de la laverie.\nLe local à vélos est derrière le bâtiment.\nPour aller au jardin, passez devant la réception puis tournez à gauche."
      },
      {
        "id": "fr-a1-u04-q07",
        "sourceStepId": "a1-reading-vocab-a1-r15",
        "prompt": "In the text, what does « une mairie » mean?",
        "answers": [
          "town hall"
        ],
        "explanation": "The contextual French expression « une mairie » has the meaning “town hall”.",
        "options": [
          "town hall",
          "media library",
          "tram"
        ],
        "context": "SARA : Tu sais où est la médiathèque ?\nLOUIS : Oui. Elle est près de la mairie.\nSARA : Est-ce qu’il y a un arrêt de tram devant ?\nLOUIS : Oui, le tram A s’arrête devant la médiathèque.\nSARA : Je prends quelle rue ?\nLOUIS : La rue Victor-Hugo. Tu continues tout droit, puis tu tournes à droite.\nSARA : Merci ! Et quel est le numéro du bâtiment ?\nLOUIS : C’est le douze."
      },
      {
        "id": "fr-a1-u04-q08",
        "sourceStepId": "a1-vocab-a1-rooms-furniture",
        "prompt": "Write the French expression for “a room (living space)”.",
        "answers": [
          "une pièce"
        ],
        "explanation": "A suitable A1 response is « une pièce »."
      },
      {
        "id": "fr-a1-u04-q09",
        "sourceStepId": "a1-vocab-a1-shops-services",
        "prompt": "Write the French expression for “a tea room” using the noun salon.",
        "answers": [
          "un salon de thé"
        ],
        "explanation": "Un salon de thé is the usual name for a tea room."
      },
      {
        "id": "fr-a1-u04-q10",
        "sourceStepId": "a1-grammar-a1-g10",
        "prompt": "Which means “There is no lift”?",
        "answers": [
          "Il n’y a pas d’ascenseur."
        ],
        "explanation": "This choice follows the rule taught in There is / there are: il y a.",
        "options": [
          "Il n’y a pas un ascenseur.",
          "Il n’y a pas d’ascenseur.",
          "Il y a ne pas ascenseur."
        ]
      },
      {
        "id": "fr-a1-u04-q11",
        "sourceStepId": "a1-grammar-a1-g11",
        "prompt": "Choose the correct contracted preposition.",
        "answers": [
          "près du cinéma"
        ],
        "explanation": "This choice follows the rule taught in Location and contracted articles.",
        "options": [
          "près de le cinéma",
          "près au cinéma",
          "près du cinéma"
        ]
      },
      {
        "id": "fr-a1-u04-q12",
        "sourceStepId": "a1-grammar-a1-g12",
        "prompt": "Choose the correct question.",
        "answers": [
          "Est-ce que vous avez un plan ?"
        ],
        "explanation": "This choice follows the rule taught in Asking basic questions.",
        "options": [
          "Est-ce que vous avez un plan ?",
          "Est-ce vous avez un plan ?",
          "Est que ce vous avez un plan ?"
        ]
      },
      {
        "id": "fr-a1-u04-q13",
        "sourceStepId": "a1-verb-aller",
        "prompt": "« Je ___ à Nice demain. » (aller)",
        "answers": [
          "vais"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "va",
          "vais",
          "allons"
        ]
      },
      {
        "id": "fr-a1-u04-q14",
        "sourceStepId": "a1-verb-venir",
        "prompt": "« Ils ___ de Lyon. » (venir)",
        "answers": [
          "viennent"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "venons",
          "viens",
          "viennent"
        ]
      },
      {
        "id": "fr-a1-u04-q15",
        "sourceStepId": "a1-phrases-a1-phrases-u4",
        "prompt": "Which is a polite way to ask for directions?",
        "answers": [
          "Excusez-moi, où est la gare ?"
        ],
        "explanation": "This formula matches the social situation and appropriate level of politeness.",
        "options": [
          "Excusez-moi, où est la gare ?",
          "Dis-moi la gare !",
          "Je suis une gare."
        ]
      },
      {
        "id": "fr-a1-u04-q16",
        "sourceStepId": "a1-grammar-a1-g12",
        "prompt": "Choose the correct location sentence.",
        "answers": [
          "La banque est à côté du musée."
        ],
        "explanation": "Only the keyed choice has the required French agreement, ordering and verb form.",
        "options": [
          "La banque est à côté de le musée.",
          "La banque est à côté du musée.",
          "La banque est côté au musée."
        ]
      }
    ]
  },
  {
    "level": "A1",
    "unit": 5,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-a1-u05-q01",
        "sourceStepId": "a1-reading-a1-r17",
        "prompt": "Which item is missing at home?",
        "answers": [
          "butter"
        ],
        "explanation": "The excerpt identifies the requested detail: nous n’avons pas de beurre",
        "context": "MÉMO POUR LE DÎNER\n— Est-ce qu’on a du riz ?\n— Oui, mais il faut acheter de la soupe, des carottes et un peu de fromage.\n— On prend aussi deux bouteilles d’eau ?\n— Bonne idée. Il reste du pain, mais nous n’avons pas de beurre.\n— Très bien. Je vais au marché maintenant.\n— Merci ! Nous mangeons à dix-neuf heures trente.",
        "options": [
          "rice",
          "bread",
          "butter"
        ]
      },
      {
        "id": "fr-a1-u05-q02",
        "sourceStepId": "a1-reading-a1-r18",
        "prompt": "How much does the raincoat cost?",
        "answers": [
          "49 euros"
        ],
        "explanation": "The excerpt identifies the requested detail: Cet imperméable bleu : 49 €.",
        "context": "VITRINE — LES VÊTEMENTS DE L’HIVER\nCe manteau noir : 65 €. Cette écharpe rouge : 14 €. Ces gants gris : 12 €. Cet imperméable bleu : 49 €.\n— Bonjour, je cherche un manteau.\n— Vous préférez ce manteau ou cet imperméable ?\n— Cet imperméable, s’il vous plaît. Il est pratique.\n— Quelle taille ?\n— Une taille M.\n— Voilà. Vous pouvez l’essayer.",
        "options": [
          "49 euros",
          "65 euros",
          "14 euros"
        ]
      },
      {
        "id": "fr-a1-u05-q03",
        "sourceStepId": "a1-reading-a1-r19",
        "prompt": "What does the man ask for with his fish?",
        "answers": [
          "potatoes"
        ],
        "explanation": "The excerpt identifies the requested detail: du poisson avec des pommes de terre",
        "context": "— Bonsoir ! Vous avez une table pour deux personnes ?\n— Oui, près de la fenêtre. Voici la carte.\n— Merci. Je voudrais une salade et du poulet, s’il vous plaît.\n— Et pour vous, monsieur ?\n— Je peux avoir du poisson avec des pommes de terre ?\n— Bien sûr. Vous voulez de l’eau ?\n— Oui, une carafe d’eau, merci.\n— Très bien. Je reviens tout de suite.",
        "options": [
          "rice",
          "potatoes",
          "salad"
        ]
      },
      {
        "id": "fr-a1-u05-q04",
        "sourceStepId": "a1-reading-a1-r20",
        "prompt": "What is the total on the receipt?",
        "answers": [
          "8.60 euros"
        ],
        "explanation": "The excerpt identifies the requested detail: TOTAL : 8,60 €",
        "context": "BOULANGERIE LE MOULIN — TICKET\n1 baguette : 1,30 €\n2 pains au chocolat : 2,80 € au total\n1 tarte aux pommes : 4,50 €\nTOTAL : 8,60 €\nMESSAGE À ÉLISE\nLes enfants ont leur goûter. Le vendeur est gentil. Je suis à la maison. Tu peux apporter des serviettes, s’il te plaît ? À tout à l’heure !",
        "options": [
          "6.80 euros",
          "4.50 euros",
          "8.60 euros"
        ]
      },
      {
        "id": "fr-a1-u05-q05",
        "sourceStepId": "a1-reading-vocab-a1-r17",
        "prompt": "In the text, what does « de la soupe » mean?",
        "answers": [
          "soup"
        ],
        "explanation": "The contextual French expression « de la soupe » has the meaning “soup”.",
        "options": [
          "soup",
          "rice",
          "carrot"
        ],
        "context": "MÉMO POUR LE DÎNER\n— Est-ce qu’on a du riz ?\n— Oui, mais il faut acheter de la soupe, des carottes et un peu de fromage.\n— On prend aussi deux bouteilles d’eau ?\n— Bonne idée. Il reste du pain, mais nous n’avons pas de beurre.\n— Très bien. Je vais au marché maintenant.\n— Merci ! Nous mangeons à dix-neuf heures trente."
      },
      {
        "id": "fr-a1-u05-q06",
        "sourceStepId": "a1-reading-vocab-a1-r18",
        "prompt": "In the text, what does « une écharpe » mean?",
        "answers": [
          "scarf"
        ],
        "explanation": "The contextual French expression « une écharpe » has the meaning “scarf”.",
        "options": [
          "coat",
          "scarf",
          "glove"
        ],
        "context": "VITRINE — LES VÊTEMENTS DE L’HIVER\nCe manteau noir : 65 €. Cette écharpe rouge : 14 €. Ces gants gris : 12 €. Cet imperméable bleu : 49 €.\n— Bonjour, je cherche un manteau.\n— Vous préférez ce manteau ou cet imperméable ?\n— Cet imperméable, s’il vous plaît. Il est pratique.\n— Quelle taille ?\n— Une taille M.\n— Voilà. Vous pouvez l’essayer."
      },
      {
        "id": "fr-a1-u05-q07",
        "sourceStepId": "a1-reading-vocab-a1-r19",
        "prompt": "In the text, what does « du poulet » mean?",
        "answers": [
          "chicken"
        ],
        "explanation": "The contextual French expression « du poulet » has the meaning “chicken”.",
        "options": [
          "salad",
          "fish",
          "chicken"
        ],
        "context": "— Bonsoir ! Vous avez une table pour deux personnes ?\n— Oui, près de la fenêtre. Voici la carte.\n— Merci. Je voudrais une salade et du poulet, s’il vous plaît.\n— Et pour vous, monsieur ?\n— Je peux avoir du poisson avec des pommes de terre ?\n— Bien sûr. Vous voulez de l’eau ?\n— Oui, une carafe d’eau, merci.\n— Très bien. Je reviens tout de suite."
      },
      {
        "id": "fr-a1-u05-q08",
        "sourceStepId": "a1-vocab-a1-food-measures",
        "prompt": "Write the French expression for “some fruit”.",
        "answers": [
          "des fruits",
          "du fruit"
        ],
        "explanation": "Des fruits refers to pieces or types of fruit. Du fruit can refer to an unspecified quantity of fruit."
      },
      {
        "id": "fr-a1-u05-q09",
        "sourceStepId": "a1-vocab-a1-colours-sizes",
        "prompt": "Write the French expression for “a cap”.",
        "answers": [
          "une casquette"
        ],
        "explanation": "A suitable A1 response is « une casquette »."
      },
      {
        "id": "fr-a1-u05-q10",
        "sourceStepId": "a1-grammar-a1-g13",
        "prompt": "Which is correct after “un litre”?",
        "answers": [
          "un litre de lait"
        ],
        "explanation": "This choice follows the rule taught in Partitives, food and amounts.",
        "options": [
          "un litre de lait",
          "un litre du lait",
          "un litre la lait"
        ]
      },
      {
        "id": "fr-a1-u05-q11",
        "sourceStepId": "a1-grammar-a1-g14",
        "prompt": "Which refers to a masculine vowel-initial noun?",
        "answers": [
          "cet hôtel"
        ],
        "explanation": "This choice follows the rule taught in Demonstratives: this, that and these.",
        "options": [
          "ce hôtel",
          "cet hôtel",
          "cette hôtel"
        ]
      },
      {
        "id": "fr-a1-u05-q12",
        "sourceStepId": "a1-grammar-a1-g15",
        "prompt": "Choose the polite café request.",
        "answers": [
          "Je voudrais du thé, s’il vous plaît."
        ],
        "explanation": "This choice follows the rule taught in Making requests with vouloir and pouvoir.",
        "options": [
          "Je veux du thé, maintenant !",
          "Toi, du thé.",
          "Je voudrais du thé, s’il vous plaît."
        ]
      },
      {
        "id": "fr-a1-u05-q13",
        "sourceStepId": "a1-verb-vouloir",
        "prompt": "« Nous ___ une table. » (vouloir)",
        "answers": [
          "voulons"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "voulons",
          "veulent",
          "voulez"
        ]
      },
      {
        "id": "fr-a1-u05-q14",
        "sourceStepId": "a1-verb-pouvoir",
        "prompt": "« Tu ___ venir ? » (pouvoir)",
        "answers": [
          "peux"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "peut",
          "peux",
          "pouvons"
        ]
      },
      {
        "id": "fr-a1-u05-q15",
        "sourceStepId": "a1-phrases-a1-phrases-u5",
        "prompt": "Which asks for the bill politely?",
        "answers": [
          "L’addition, s’il vous plaît."
        ],
        "explanation": "This formula matches the social situation and appropriate level of politeness.",
        "options": [
          "La facture de bureau.",
          "Maintenant l’argent !",
          "L’addition, s’il vous plaît."
        ]
      },
      {
        "id": "fr-a1-u05-q16",
        "sourceStepId": "a1-grammar-a1-g15",
        "prompt": "Which ordering expression is natural?",
        "answers": [
          "Deux cafés au lait, s’il vous plaît."
        ],
        "explanation": "Only the keyed choice has the required French agreement, ordering and verb form.",
        "options": [
          "Deux cafés au lait, s’il vous plaît.",
          "Deux café des laits, s’il vous plaît.",
          "Deux cafés de le lait, s’il vous plaît."
        ]
      }
    ]
  },
  {
    "level": "A1",
    "unit": 6,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-a1-u06-q01",
        "sourceStepId": "a1-reading-a1-r21",
        "prompt": "Which activity does the sister prefer?",
        "answers": [
          "yoga"
        ],
        "explanation": "The excerpt identifies the requested detail: Ma sœur préfère faire du yoga.",
        "context": "MAISON DES CULTURES — ACTIVITÉS DU MOIS\nMardi : on fait de la danse.\nMercredi : les enfants jouent au tennis.\nJeudi : un groupe joue de la guitare.\nSamedi : atelier de photographie.\nMoi, j’aime dessiner et écouter de la musique. Ma sœur préfère faire du yoga. Nous allons au centre chaque semaine.\nPour participer, écrivez à l’accueil avant vendredi.",
        "options": [
          "tennis",
          "yoga",
          "guitar"
        ]
      },
      {
        "id": "fr-a1-u06-q02",
        "sourceStepId": "a1-reading-a1-r22",
        "prompt": "What time does the group plan to meet?",
        "answers": [
          "15:00"
        ],
        "explanation": "The excerpt identifies the requested detail: à quinze heures devant le jardin",
        "context": "NORA : Samedi, je vais visiter le jardin botanique. Qui vient ?\nSAMIR : Je vais travailler le matin, mais je vais être libre à quinze heures.\nNORA : Pas de problème. Nous allons nous retrouver à l’entrée.\nMAYA : Je vais apporter des biscuits.\nSAMIR : Je vais prendre mon appareil photo.\nNORA : Super ! À samedi, à quinze heures devant le jardin.",
        "options": [
          "09:00",
          "18:00",
          "15:00"
        ]
      },
      {
        "id": "fr-a1-u06-q03",
        "sourceStepId": "a1-reading-a1-r23",
        "prompt": "Why is the picnic planned for Sunday?",
        "answers": [
          "because the forecast is sunny"
        ],
        "explanation": "The excerpt identifies the requested detail: parce que la météo annonce du soleil",
        "context": "Bonjour Amine,\nDimanche, nous organisons un pique-nique au parc parce que la météo annonce du soleil. Nous pouvons jouer au badminton et écouter de la musique.\nTu peux venir avec ta sœur. Apporte un sandwich ou un fruit, mais pas de boissons : nous avons déjà de l’eau.\nÀ dimanche !\nMina\nRÉPONSE : Merci pour l’invitation ! Je viens, mais ma sœur travaille dimanche. À bientôt !",
        "options": [
          "because the forecast is sunny",
          "because it is snowing",
          "because the park closes Saturday"
        ]
      },
      {
        "id": "fr-a1-u06-q04",
        "sourceStepId": "a1-reading-a1-r24",
        "prompt": "What is the student ticket price?",
        "answers": [
          "6 euros"
        ],
        "explanation": "The excerpt identifies the requested detail: Tarif étudiant : 6 €.",
        "context": "CINÉMA LES LUMIÈRES\nVendredi à 19 h 30 : film « Une famille en voyage ». Durée : 85 minutes. Tarif étudiant : 6 €.\nAVIS DE LÉNA\nJ’aime cette petite salle. Le film est amusant et les acteurs parlent clairement. Mon ami préfère les films d’action, mais il aime aussi cette histoire.\nLa semaine prochaine, nous allons revenir pour une autre séance.",
        "options": [
          "8 euros",
          "6 euros",
          "12 euros"
        ]
      },
      {
        "id": "fr-a1-u06-q05",
        "sourceStepId": "a1-reading-vocab-a1-r21",
        "prompt": "In the text, what does « le tennis » mean?",
        "answers": [
          "tennis"
        ],
        "explanation": "The contextual French expression « le tennis » has the meaning “tennis”.",
        "options": [
          "dance",
          "guitar",
          "tennis"
        ],
        "context": "MAISON DES CULTURES — ACTIVITÉS DU MOIS\nMardi : on fait de la danse.\nMercredi : les enfants jouent au tennis.\nJeudi : un groupe joue de la guitare.\nSamedi : atelier de photographie.\nMoi, j’aime dessiner et écouter de la musique. Ma sœur préfère faire du yoga. Nous allons au centre chaque semaine.\nPour participer, écrivez à l’accueil avant vendredi."
      },
      {
        "id": "fr-a1-u06-q06",
        "sourceStepId": "a1-reading-vocab-a1-r22",
        "prompt": "In the botanical garden dialogue, what does « l’entrée » mean?",
        "answers": [
          "entrance"
        ],
        "explanation": "The contextual French expression « une entrée » has the meaning “entrance”.",
        "options": [
          "entrance",
          "botanical garden",
          "biscuit / cookie"
        ],
        "context": "NORA : Samedi, je vais visiter le jardin botanique. Qui vient ?\nSAMIR : Je vais travailler le matin, mais je vais être libre à quinze heures.\nNORA : Pas de problème. Nous allons nous retrouver à l’entrée.\nMAYA : Je vais apporter des biscuits.\nSAMIR : Je vais prendre mon appareil photo.\nNORA : Super ! À samedi, à quinze heures devant le jardin."
      },
      {
        "id": "fr-a1-u06-q07",
        "sourceStepId": "a1-reading-vocab-a1-r23",
        "prompt": "In the text, what does « la météo » mean?",
        "answers": [
          "weather forecast"
        ],
        "explanation": "The contextual French expression « la météo » has the meaning “weather forecast”.",
        "options": [
          "picnic",
          "weather forecast",
          "sun"
        ],
        "context": "Bonjour Amine,\nDimanche, nous organisons un pique-nique au parc parce que la météo annonce du soleil. Nous pouvons jouer au badminton et écouter de la musique.\nTu peux venir avec ta sœur. Apporte un sandwich ou un fruit, mais pas de boissons : nous avons déjà de l’eau.\nÀ dimanche !\nMina\nRÉPONSE : Merci pour l’invitation ! Je viens, mais ma sœur travaille dimanche. À bientôt !"
      },
      {
        "id": "fr-a1-u06-q08",
        "sourceStepId": "a1-vocab-a1-leisure",
        "prompt": "Write the French expression for “a film”.",
        "answers": [
          "un film"
        ],
        "explanation": "A suitable A1 response is « un film »."
      },
      {
        "id": "fr-a1-u06-q09",
        "sourceStepId": "a1-vocab-a1-weather-seasons",
        "prompt": "Write the French expression for “it's cold”.",
        "answers": [
          "il fait froid"
        ],
        "explanation": "A suitable A1 response is « il fait froid »."
      },
      {
        "id": "fr-a1-u06-q10",
        "sourceStepId": "a1-grammar-a1-g16",
        "prompt": "Which phrase says someone plays an instrument?",
        "answers": [
          "Elle joue du piano."
        ],
        "explanation": "This choice follows the rule taught in Likes, sports and activities.",
        "options": [
          "Elle joue au piano.",
          "Elle fait au piano.",
          "Elle joue du piano."
        ]
      },
      {
        "id": "fr-a1-u06-q11",
        "sourceStepId": "a1-grammar-a1-g17",
        "prompt": "Choose the near-future sentence.",
        "answers": [
          "Ils vont voyager dimanche."
        ],
        "explanation": "This choice follows the rule taught in Futur proche: immediate plans.",
        "options": [
          "Ils vont voyager dimanche.",
          "Ils vont voyagent dimanche.",
          "Ils voyager vont dimanche."
        ]
      },
      {
        "id": "fr-a1-u06-q12",
        "sourceStepId": "a1-grammar-a1-g18",
        "prompt": "Which sentence explains a reason?",
        "answers": [
          "Je reste parce que je suis fatigué."
        ],
        "explanation": "This choice follows the rule taught in Joining simple ideas.",
        "options": [
          "Je reste mais je suis fatigué.",
          "Je reste parce que je suis fatigué.",
          "Je reste et je suis fatigué."
        ]
      },
      {
        "id": "fr-a1-u06-q13",
        "sourceStepId": "a1-verb-devoir",
        "prompt": "« Vous ___ partir tôt ? » (devoir)",
        "answers": [
          "devez"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "doivent",
          "dois",
          "devez"
        ]
      },
      {
        "id": "fr-a1-u06-q14",
        "sourceStepId": "a1-verb-devoir",
        "prompt": "« Ils ___ arriver avant midi. » (devoir)",
        "answers": [
          "doivent"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "doivent",
          "devons",
          "dois"
        ]
      },
      {
        "id": "fr-a1-u06-q15",
        "sourceStepId": "a1-phrases-a1-phrases-u6",
        "prompt": "Which politely accepts an invitation?",
        "answers": [
          "Avec plaisir !"
        ],
        "explanation": "This formula matches the social situation and appropriate level of politeness.",
        "options": [
          "Je ne suis pas jardin.",
          "Avec plaisir !",
          "À une entrée !"
        ]
      },
      {
        "id": "fr-a1-u06-q16",
        "sourceStepId": "a1-grammar-a1-g18",
        "prompt": "Which complete sentence has correct word order?",
        "answers": [
          "Nous allons regarder un film ce soir."
        ],
        "explanation": "Only the keyed choice has the required French agreement, ordering and verb form.",
        "options": [
          "Nous allons regardons un film ce soir.",
          "Nous allons un film regarder ce soir.",
          "Nous allons regarder un film ce soir."
        ]
      }
    ]
  },
  {
    "level": "A1",
    "unit": 7,
    "isDemo": false,
    "passPercent": 80,
    "questions": [
      {
        "id": "fr-a1-u07-q01",
        "sourceStepId": "a1-reading-a1-r25",
        "prompt": "Which platform should travellers use?",
        "answers": [
          "platform 5"
        ],
        "explanation": "The excerpt identifies the requested detail: utilisez maintenant le quai 5, et non le quai 3",
        "context": "GARE DE BORDEAUX — ANNONCE\nAttention, voyageurs ! Le train numéro 8426 pour Nantes part à 14 h 20.\nChangement de quai : utilisez maintenant le quai 5, et non le quai 3.\nPrésentez votre billet au personnel avant de monter dans le train.\nNe laissez pas vos bagages sans surveillance.\nMerci de votre attention et bon voyage !",
        "options": [
          "platform 5",
          "platform 3",
          "platform 4"
        ]
      },
      {
        "id": "fr-a1-u07-q02",
        "sourceStepId": "a1-reading-a1-r26",
        "prompt": "At what time will the train arrive?",
        "answers": [
          "09:47"
        ],
        "explanation": "The excerpt identifies the requested detail: arrivée à 09 h 47",
        "context": "CONFIRMATION DE VOYAGE\nBonjour, Fatima,\nVotre trajet est confirmé : départ de Paris pour Bruxelles le 12 mai à 08 h 25, arrivée à 09 h 47.\nVous voyagez en train, en deuxième classe.\nÀ Bruxelles, l’hôtel est dans le centre, près de la Grand-Place. Vous pouvez aller à l’hôtel à pied depuis la gare.\nPour toute question, contactez notre service clients.\nBon séjour !",
        "options": [
          "08:25",
          "09:47",
          "10:47"
        ]
      },
      {
        "id": "fr-a1-u07-q03",
        "sourceStepId": "a1-reading-a1-r27",
        "prompt": "What did Emma buy in Québec?",
        "answers": [
          "a postcard"
        ],
        "explanation": "The excerpt identifies the requested detail: j’ai acheté une carte postale pour toi",
        "context": "Chère Zoé,\nJe suis à Québec avec mon cousin. Hier, nous avons visité le musée de la civilisation et nous avons regardé les bateaux sur le fleuve.\nLe matin, j’ai acheté une carte postale pour toi. Nous avons mangé dans un petit restaurant. Le soir, j’ai téléphoné à mes parents.\nAujourd’hui, nous allons marcher dans la vieille ville. Il fait froid, mais le paysage est magnifique.\nÀ bientôt !\nEmma",
        "options": [
          "a train ticket",
          "an umbrella",
          "a postcard"
        ]
      },
      {
        "id": "fr-a1-u07-q04",
        "sourceStepId": "a1-reading-a1-r28",
        "prompt": "Which symptom does the customer mention?",
        "answers": [
          "a fever"
        ],
        "explanation": "The excerpt identifies the requested detail: j’ai un peu de fièvre",
        "context": "— Bonjour, madame. J’ai mal à la tête et j’ai un peu de fièvre.\n— Depuis quand ?\n— Depuis ce matin. Je suis fatigué.\n— Vous avez une allergie ?\n— Non. Je voudrais un conseil, s’il vous plaît.\n— Vous pouvez boire de l’eau et vous reposer. Si les symptômes continuent, contactez un médecin.\n— Merci beaucoup. Au revoir.\n— Bonne journée, monsieur.",
        "options": [
          "a fever",
          "a broken arm",
          "a toothache"
        ]
      },
      {
        "id": "fr-a1-u07-q05",
        "sourceStepId": "a1-reading-vocab-a1-r25",
        "prompt": "In the text, what does « un quai » mean?",
        "answers": [
          "platform"
        ],
        "explanation": "The contextual French expression « un quai » has the meaning “platform”.",
        "options": [
          "traveller",
          "platform",
          "ticket"
        ],
        "context": "GARE DE BORDEAUX — ANNONCE\nAttention, voyageurs ! Le train numéro 8426 pour Nantes part à 14 h 20.\nChangement de quai : utilisez maintenant le quai 5, et non le quai 3.\nPrésentez votre billet au personnel avant de monter dans le train.\nNe laissez pas vos bagages sans surveillance.\nMerci de votre attention et bon voyage !"
      },
      {
        "id": "fr-a1-u07-q06",
        "sourceStepId": "a1-reading-vocab-a1-r26",
        "prompt": "In the text, what does « un départ » mean?",
        "answers": [
          "departure"
        ],
        "explanation": "The contextual French expression « un départ » has the meaning “departure”.",
        "options": [
          "journey",
          "arrival",
          "departure"
        ],
        "context": "CONFIRMATION DE VOYAGE\nBonjour, Fatima,\nVotre trajet est confirmé : départ de Paris pour Bruxelles le 12 mai à 08 h 25, arrivée à 09 h 47.\nVous voyagez en train, en deuxième classe.\nÀ Bruxelles, l’hôtel est dans le centre, près de la Grand-Place. Vous pouvez aller à l’hôtel à pied depuis la gare.\nPour toute question, contactez notre service clients.\nBon séjour !"
      },
      {
        "id": "fr-a1-u07-q07",
        "sourceStepId": "a1-reading-vocab-a1-r27",
        "prompt": "In the text, what does « un fleuve » mean?",
        "answers": [
          "river that flows into the sea"
        ],
        "explanation": "The contextual French expression « un fleuve » has the meaning “river that flows into the sea”.",
        "options": [
          "river that flows into the sea",
          "cousin",
          "boat"
        ],
        "context": "Chère Zoé,\nJe suis à Québec avec mon cousin. Hier, nous avons visité le musée de la civilisation et nous avons regardé les bateaux sur le fleuve.\nLe matin, j’ai acheté une carte postale pour toi. Nous avons mangé dans un petit restaurant. Le soir, j’ai téléphoné à mes parents.\nAujourd’hui, nous allons marcher dans la vieille ville. Il fait froid, mais le paysage est magnifique.\nÀ bientôt !\nEmma"
      },
      {
        "id": "fr-a1-u07-q08",
        "sourceStepId": "a1-vocab-a1-travel-essentials",
        "prompt": "Write the French expression for “a city map”.",
        "answers": [
          "un plan de ville",
          "un plan de la ville",
          "une carte de la ville"
        ],
        "explanation": "Un plan de ville, un plan de la ville and une carte de la ville can all refer to a city map."
      },
      {
        "id": "fr-a1-u07-q09",
        "sourceStepId": "a1-vocab-a1-health-assistance",
        "prompt": "Write the French expression for “an emergency”.",
        "answers": [
          "une urgence"
        ],
        "explanation": "A suitable A1 response is « une urgence »."
      },
      {
        "id": "fr-a1-u07-q10",
        "sourceStepId": "a1-grammar-a1-g19",
        "prompt": "Which instruction uses the polite vous form of the imperative?",
        "answers": [
          "Prenez le prochain bus."
        ],
        "explanation": "Prenez is the vous imperative. Vous prenez is the present indicative and prends is the tu imperative.",
        "options": [
          "Vous prenez le prochain bus.",
          "Prenez le prochain bus.",
          "Prends le prochain bus."
        ]
      },
      {
        "id": "fr-a1-u07-q11",
        "sourceStepId": "a1-grammar-a1-g20",
        "prompt": "Which travel expression is standard?",
        "answers": [
          "en avion"
        ],
        "explanation": "This choice follows the rule taught in Travelling: en, à, de and destinations.",
        "options": [
          "à avion",
          "par avion de",
          "en avion"
        ]
      },
      {
        "id": "fr-a1-u07-q12",
        "sourceStepId": "a1-grammar-a1-g21",
        "prompt": "Which completed-past sentence is correct?",
        "answers": [
          "Nous avons écouté la radio hier."
        ],
        "explanation": "This choice follows the rule taught in First look at the passé composé.",
        "options": [
          "Nous avons écouté la radio hier.",
          "Nous avons écouter la radio hier.",
          "Nous sommes écouté la radio hier."
        ]
      },
      {
        "id": "fr-a1-u07-q13",
        "sourceStepId": "a1-verb-partir",
        "prompt": "« Elle ___ demain matin. » (partir)",
        "answers": [
          "part"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "pars",
          "part",
          "partons"
        ]
      },
      {
        "id": "fr-a1-u07-q14",
        "sourceStepId": "a1-verb-partir",
        "prompt": "« Vous ___ mardi ? » (partir)",
        "answers": [
          "partez"
        ],
        "explanation": "The subject selects the indicated present-tense form.",
        "options": [
          "partons",
          "partent",
          "partez"
        ]
      },
      {
        "id": "fr-a1-u07-q15",
        "sourceStepId": "a1-phrases-a1-phrases-u7",
        "prompt": "Which phrase requests assistance politely?",
        "answers": [
          "J’ai besoin d’aide, s’il vous plaît."
        ],
        "explanation": "This formula matches the social situation and appropriate level of politeness.",
        "options": [
          "J’ai besoin d’aide, s’il vous plaît.",
          "Aide, maintenant !",
          "Je suis un billet."
        ]
      },
      {
        "id": "fr-a1-u07-q16",
        "sourceStepId": "a1-grammar-a1-g21",
        "prompt": "Which is correct for a completed regular -er action?",
        "answers": [
          "Elles ont préparé le dîner."
        ],
        "explanation": "Only the keyed choice has the required French agreement, ordering and verb form.",
        "options": [
          "Elles ont préparer le dîner.",
          "Elles ont préparé le dîner.",
          "Elles sont préparé le dîner."
        ]
      }
    ]
  }
];
