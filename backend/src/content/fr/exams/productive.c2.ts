import { c2ReadingSources } from '../reading/c2';
import type { ExamProductivePractice } from '../../../types/exams';

export const productivePracticeC2: Record<number | 'final', ExamProductivePractice> = {
  "1": {
    "speaking": {
      "prompt": "Present a 7-minute opening statement, then take 8 minutes of adversarial questions about a disputed municipal decision. Distinguish reservations that call for redesign from evidence that would justify cancellation.",
      "target": "7-minute opening, then 8 minutes of discussion",
      "partnerPrompt": "Defend preserving the existing plan. Ask which reservation calls for a redesign and what evidence would justify going further.",
      "criteria": [
        "Accurate source attribution",
        "Nuance and precision of argument",
        "Register and prosody",
        "Interaction and responses to challenges"
      ]
    },
    "writing": {
      "prompt": "Write a 520–650-word editorial for a regional journal responding to a disputed redevelopment decision. Use two contrasting positions, explicitly separate what is documented from what is alleged, and explain which reservations would change your conclusion. Include an 80-word corrected headline/sidebar.",
      "target": "520–650 words",
      "criteria": [
        "Accurate reconstruction of competing positions",
        "Evidence and argumentative structure",
        "Stylistic range and precision",
        "Register, cohesion and language control"
      ]
    }
  },
  "2": {
    "speaking": {
      "prompt": "Act as the interpreter of a disputed public comment, compare two possible renderings, and explain the consequences of changing one modal marker. Switch between professional and public-facing registers.",
      "target": "Up to 7 minutes, then questions",
      "partnerPrompt": "Challenge a proposed translation by pointing to a modal marker or a change in audience. Ask the speaker to justify the revised formulation.",
      "criteria": [
        "Accurate source attribution",
        "Nuance and precision of argument",
        "Register and prosody",
        "Interaction and responses to challenges"
      ]
    },
    "writing": {
      "prompt": "Write a 500–650-word translator’s note for a hypothetical scene whose speaker uses ambiguous irony. Present two defensible renderings, explain gains and losses of each, quote brief original French wording that you invent, and justify the option selected for two audiences.",
      "target": "500–650 words",
      "criteria": [
        "Accurate reconstruction of competing positions",
        "Evidence and argumentative structure",
        "Stylistic range and precision",
        "Register, cohesion and language control"
      ]
    }
  },
  "3": {
    "speaking": {
      "prompt": "Summarise the methodological limitations of an invented study in 6 minutes and handle an 8-minute panel debate in which one member presses for a simple headline.",
      "target": "6 minutes, then 8 minutes of discussion",
      "partnerPrompt": "Argue that the increase in visits speaks for itself. Ask which alternative explanation is most serious and what observation could distinguish it.",
      "criteria": [
        "Accurate source attribution",
        "Nuance and precision of argument",
        "Register and prosody",
        "Interaction and responses to challenges"
      ]
    },
    "writing": {
      "prompt": "Write a 550–700-word referee report on a hypothetical policy-impact study. Explain at least two competing causal explanations, propose an auditable redesign, distinguish observed findings from projected effects, and revise the headline conclusion.",
      "target": "550–700 words",
      "criteria": [
        "Accurate reconstruction of competing positions",
        "Evidence and argumentative structure",
        "Stylistic range and precision",
        "Register, cohesion and language control"
      ]
    }
  },
  "4": {
    "speaking": {
      "prompt": "Give a 7-minute close reading of an invented narrative scene, identifying narrator viewpoint, temporal shifts and implied irony. Respond to counter-readings without treating interpretations as facts.",
      "target": "7 minutes, then questions",
      "partnerPrompt": "Propose a different reading of one silence or narrative choice. Ask what supports each interpretation.",
      "criteria": [
        "Accurate source attribution",
        "Nuance and precision of argument",
        "Register and prosody",
        "Interaction and responses to challenges"
      ]
    },
    "writing": {
      "prompt": "Write a 520–680-word review of an invented archive-based play. Analyse narration, temporal arrangement and one form of indirect voice; identify where the staging risks converting a conjecture into a fact.",
      "target": "520–680 words",
      "criteria": [
        "Accurate reconstruction of competing positions",
        "Evidence and argumentative structure",
        "Stylistic range and precision",
        "Register, cohesion and language control"
      ]
    }
  },
  "5": {
    "speaking": {
      "prompt": "Chair a simulation involving an authority and an affected resident; preserve procedural rights while agreeing on verifiable next steps. Respond to a challenge that immediate safety justifies silence.",
      "target": "Up to 8 minutes, then discussion",
      "partnerPrompt": "Argue that the authority needed to act immediately. Ask what can be disclosed now and what review should follow.",
      "criteria": [
        "Accurate source attribution",
        "Nuance and precision of argument",
        "Register and prosody",
        "Interaction and responses to challenges"
      ]
    },
    "writing": {
      "prompt": "Draft a 550–700-word memorandum for an ombudsperson. Analyse an invented disputed refusal, separate urgent interim action from final sanction, establish who must give reasons, and propose practical procedural safeguards.",
      "target": "550–700 words",
      "criteria": [
        "Accurate reconstruction of competing positions",
        "Evidence and argumentative structure",
        "Stylistic range and precision",
        "Register, cohesion and language control"
      ]
    }
  },
  "6": {
    "speaking": {
      "prompt": "Explain competing environmental forecasts to a non-specialist audience in 8 minutes, identify what remains unknown, then engage in an 8-minute debate over an irreversible policy choice.",
      "target": "8 minutes, then 8 minutes of discussion",
      "partnerPrompt": "Ask whether the aggregate indicator justifies a commitment everywhere. Ask whose experience might be hidden and how review would work.",
      "criteria": [
        "Accurate source attribution",
        "Nuance and precision of argument",
        "Register and prosody",
        "Interaction and responses to challenges"
      ]
    },
    "writing": {
      "prompt": "Write a 550–700-word policy briefing combining an invented dataset summary and a fictional residents’ submission. Explain where the data are not comparable, map distributional consequences, and set triggers for revising a decision.",
      "target": "550–700 words",
      "criteria": [
        "Accurate reconstruction of competing positions",
        "Evidence and argumentative structure",
        "Stylistic range and precision",
        "Register, cohesion and language control"
      ]
    }
  },
  "7": {
    "speaking": {
      "prompt": "Present a 9-minute synthesis of three contrasting sources, followed by 10 minutes of questioning. Preserve the strongest rival claim, correct deliberate misquotations and revise your stance transparently.",
      "target": "9 minutes, then questions",
      "partnerPrompt": "Challenge the strongest rival claim as if it were the speaker’s own. Ask them to correct the attribution and defend their conclusion.",
      "criteria": [
        "Accurate source attribution",
        "Nuance and precision of argument",
        "Register and prosody",
        "Interaction and responses to challenges"
      ]
    },
    "writing": {
      "prompt": "Write a 650–850-word structured article for an educated public based on three original documents you create or receive (ideally a dossier of about 2,000 French words). Reconstruct competing views fairly, state your own thesis, concede the strongest objection and maintain exact source attribution.",
      "target": "650–850 words",
      "criteria": [
        "Accurate reconstruction of competing positions",
        "Evidence and argumentative structure",
        "Stylistic range and precision",
        "Register, cohesion and language control"
      ]
    }
  },
  "final": {
    "sources": [
      {
        "title": "Document 1 — L’ombre à l’échelle de la rue",
        "text": "Extrait du rapport d’évaluation d’un observatoire municipal du climat fictif\n\nUne agglomération de taille moyenne expérimente depuis quatre étés un programme de création d’îlots de fraîcheur. Des arbres ont été plantés, des cours d’école partiellement désimperméabilisées et des espaces de repos ouverts autour de plusieurs arrêts de transport. Les cartes diffusées à la presse présentent une baisse de température de surface dans certains secteurs. Le chiffre est réel, mais son interprétation exige de distinguer la température des matériaux, celle de l’air et l’exposition vécue par les habitants. Une cour dont le revêtement chauffe moins ne garantit pas, à elle seule, une journée confortable pour une personne qui attend le bus sans protection solaire.\n\nL’équipe a donc associé mesures instrumentales et parcours commentés. Elle a demandé à des habitants de décrire non seulement les lieux qu’ils trouvent agréables, mais aussi ceux qu’ils évitent. Cette enquête a révélé une géographie du temps. Le marché, bien ombragé le matin, devient éprouvant lorsque les bâches sont retirées en début d’après-midi ; à l’inverse, une place très minérale bénéficie le soir d’une ventilation appréciée. Les usages ne se distribuent pas uniformément : personnes âgées, livreurs, familles avec poussette et travailleurs de plein air ne traversent pas la ville aux mêmes heures.\n\nIl serait inexact d’affirmer que les nouveaux aménagements sont sans effet. Des participants décrivent un meilleur confort, et plusieurs relevés montrent des améliorations localisées. Toutefois, les résultats ne couvrent pas les périodes de canicule les plus longues, et les sites choisis pour l’expérimentation étaient déjà relativement faciles à transformer. Des quartiers plus denses, où la plantation nécessite de déplacer des réseaux souterrains, restent largement absents de l’échantillon. Généraliser la baisse observée à l’ensemble de la ville reviendrait à effacer cette sélection.\n\nLe rapport propose trois évolutions. Premièrement, publier séparément les mesures de surface, d’air et de confort ressenti. Deuxièmement, rendre visibles les heures et les conditions météorologiques des relevés. Troisièmement, définir des objectifs d’accès : une personne doit pouvoir rejoindre un espace réellement protecteur sans parcourir une distance excessive. Le nombre d’arbres plantés reste une information intéressante, mais ne saurait devenir l’indicateur unique d’une politique dont la finalité est l’expérience humaine de la chaleur.\n\nLes auteurs insistent enfin sur la dimension révisable du programme. Certaines essences végétales se révèlent peu adaptées, et des protections temporaires répondent mieux à des besoins immédiats. Un aménagement réussi ne peut être reconnu à la seule photographie du jour de son inauguration. Il doit être évalué selon son entretien, son usage et la capacité de la collectivité à corriger ce qui n’a pas fonctionné comme prévu."
      },
      {
        "title": "Document 2 — L’ombre n’est pas un luxe",
        "text": "Tribune d’une organisatrice de quartier fictive\n\nOn nous annonce chaque année une ville plus verte. Les dossiers de communication alignent des photographies d’allées plantées, de façades fleuries et de promeneurs ravis. Il serait injuste d’y voir uniquement de la publicité : des changements concrets ont été accomplis, parfois à l’initiative de services municipaux tenaces. Mais le choix des lieux montrés ne doit pas dissimuler les espaces laissés dans l’ombre de la politique elle-même. La fraîcheur des cours rénovées vaut-elle consolation pour ceux dont les logements deviennent inhabitables plusieurs semaines par an ?\n\nDans notre quartier, on promet une nouvelle promenade arborée le long d’un ancien canal. Nous ne la refusons pas. Nous demandons simplement pourquoi le petit passage qui mène à l’arrêt de bus, parcouru chaque jour par des centaines de personnes, n’a pas été étudié avec la même attention. Il n’offre ni banc ni point d’eau, et ses façades réverbèrent la chaleur. Les services répondent que la promenade relève d’un programme de transformation urbaine, tandis que le passage dépend de l’entretien courant. Voilà précisément le problème : la frontière entre deux budgets administratifs devient une frontière entre deux façons d’habiter la ville.\n\nLes dépenses de prestige sont visibles, les bénéfices ordinaires plus difficiles à photographier. Pourtant, l’effet d’un banc ombragé peut être déterminant pour une personne qui hésite à sortir par forte chaleur. On objecte que multiplier les petits équipements risque de disperser les moyens. Sans doute. Encore faut-il comparer ce risque au coût social du renoncement : rendez-vous manqués, isolement, travail rendu plus pénible, déplacements reportés. Aucun indicateur ne traduira parfaitement ces expériences, mais leur absence des tableaux budgétaires ne prouve pas qu’elles ne coûtent rien.\n\nOn parle aussi de participation. Les habitants sont invités à placer des points sur une carte numérique, puis reçoivent une synthèse où les propositions les plus fréquentes sont regroupées par catégorie. Ceux qui disposent de peu de temps ou d’un accès numérique fragile sont moins représentés. Une consultation ne devient pas équitable par le seul fait que tout le monde pouvait théoriquement répondre. Il faudrait aller à la rencontre des personnes les moins visibles et leur rendre compte des raisons pour lesquelles certaines demandes seront retenues ou écartées.\n\nNous n’exigeons pas que chaque rue bénéficie immédiatement du même investissement. Nous demandons des critères publics, des priorités assumées et la possibilité de les contester. L’ombre n’est pas un décor aimable ajouté après la grande politique d’aménagement. En période de chaleur durable, elle fait partie des conditions matérielles d’une liberté aussi élémentaire que celle de se déplacer."
      },
      {
        "title": "Document 3 — « Le meilleur emplacement sur une carte n’est pas toujours un lieu où l’on reste »",
        "text": "Entretien remanié avec un architecte paysagiste et une intervenante de santé de quartier fictifs\n\nIntervieweuse : Les nouveaux espaces végétalisés reçoivent des commentaires favorables. Pourquoi le dispositif est-il néanmoins discuté ?\n\nArchitecte : Parce qu’un bon résultat agrégé peut cacher des expériences opposées. Sur un site, nous avons planté des arbres le long d’une aire de jeux. Deux ans plus tard, ils étaient encore trop petits pour offrir l’ombre attendue. La commune avait annoncé un bénéfice immédiat ; or la stratégie choisie ne produira pleinement ses effets que dans plusieurs années. Entre-temps, les familles ont besoin de protections temporaires. Nous avons dû reconnaître ce décalage plutôt que de le présenter comme une critique injuste du projet.\n\nProfessionnelle de santé : Il existe aussi une question d’accessibilité. Une personne qui se déplace lentement ne juge pas la distance comme un joggeur. Un passage de deux cents mètres peut être impraticable si l’on doit attendre au soleil à chaque traversée. Des habitants disent qu’ils apprécient les nouveaux arbres, mais continuent de prendre un taxi pour rejoindre le centre médical. Leur appréciation favorable ne signifie donc pas que le problème du déplacement est résolu.\n\nIntervieweuse : Faut-il renoncer aux grands projets visibles au profit d’une accumulation d’interventions locales ?\n\nArchitecte : Ce serait une opposition artificielle. Certains grands aménagements rendent possibles des continuités écologiques et des usages auxquels un banc isolé ne répond pas. D’autres interventions, plus modestes, apportent un bénéfice rapide. La question est de savoir comment les combiner dans le temps. Un projet ne devrait pas être choisi seulement parce qu’il est spectaculaire, ni rejeté simplement parce qu’il l’est. Il faut regarder ses effets réels, ses coûts d’entretien et les besoins auxquels il prétend répondre.\n\nProfessionnelle de santé : J’ajouterais qu’un espace fréquenté n’est pas nécessairement un espace accueillant pour tous. Les personnes âgées peuvent éviter une place animée parce qu’elles ne s’y sentent pas en sécurité, même lorsque la température y est plus basse. Une mesure thermique ne remplace pas l’écoute. Mais inversement, une série de témoignages ne remplace pas des relevés fiables : chacun éclaire une dimension que l’autre ne saisit pas entièrement.\n\nIntervieweuse : Que devrait contenir un bilan public honnête ?\n\nArchitecte : Les objectifs initiaux, les observations, les limites de l’échantillon et les corrections déjà engagées. Nous devrions aussi dire qui supporte l’entretien et à quelle échéance un résultat peut être raisonnablement attendu.\n\nProfessionnelle de santé : Et il faudrait surtout expliquer pourquoi une demande n’a pas été retenue. Une personne accepte plus facilement une décision contestable lorsqu’elle peut en comprendre les raisons et lorsqu’il existe une possibilité véritable de la discuter."
      },
      {
        "title": "Document 4 — Choisir sans promettre l’impossible",
        "text": "Note d’orientation d’un groupe de travail interservices fictif\n\nLa politique des îlots de fraîcheur place la collectivité devant une difficulté classique : elle doit agir avant de connaître parfaitement les effets de chaque choix, tout en rendant ses arbitrages contrôlables. Deux réponses extrêmes seraient insatisfaisantes. Attendre une connaissance exhaustive conduirait à différer des protections nécessaires ; annoncer que chaque plantation aura un effet certain reviendrait à transformer une décision politique en promesse scientifique. La note propose une méthode intermédiaire fondée sur des décisions révisables, une surveillance proportionnée et l’explicitation des critères.\n\nL’argument de l’efficacité immédiate ne devrait pas conduire à négliger la durée. Certains dispositifs temporaires répondent à une urgence ; d’autres exigent un entretien annuel dont le financement n’est pas acquis. Inversement, des investissements structurants apportent peu de confort à court terme mais peuvent devenir indispensables lorsque les températures augmentent. L’évaluation doit distinguer les horizons temporels au lieu de ranger toutes les interventions dans un classement unique. Une comparaison honnête des coûts inclut la maintenance et les conséquences de l’inaction, sans supposer que ces conséquences se distribuent également entre les habitants.\n\nLa concertation doit également changer de forme. Un questionnaire numérique n’est qu’un canal parmi d’autres. L’équipe recommande des observations de terrain, des permanences dans des lieux fréquentés à des horaires différents et des entretiens avec des personnes peu représentées dans les réunions publiques. Cette diversité de méthodes ne produit pas automatiquement une décision consensuelle. Elle permet plutôt d’identifier des arbitrages contestables en connaissance de cause, et de rendre visibles les désaccords que le vote final ne résoudra pas.\n\nTrois garde-fous sont proposés. Pour chaque projet, la commune publierait une fiche précisant la population concernée, les bénéfices recherchés, les données disponibles, les incertitudes décisives et le responsable du suivi. Un contrôle indépendant vérifierait les conclusions les plus importantes à une échéance annoncée. Enfin, toute intervention présentant des effets indésirables persistants pourrait faire l’objet d’un réexamen selon une procédure accessible. Ce dispositif n’élimine pas la possibilité d’un mauvais choix. Il réduit le risque qu’une erreur connue devienne irréversible faute d’avoir prévu la manière de la reconnaître.\n\nIl reste à assumer que la politique d’adaptation ne produira pas une ville uniformément fraîche. Les contraintes physiques diffèrent, les usages varient et les budgets sont limités. Le débat public devrait donc porter moins sur la promesse d’un confort identique en tout lieu que sur les raisons vérifiables des priorités, la protection des personnes les plus exposées et la capacité collective de corriger les choix à mesure que l’on apprend."
      }
    ],
    "speaking": {
      "prompt": "Listen to the four excerpts on evaluating public claims and decisions. Summarise their central arguments with attribution, then defend a position about how an institution can act under uncertainty and remain accountable. Answer your partner’s challenge using at least two of the excerpts.",
      "target": "Four listening excerpts, then an eight-minute presentation and discussion",
      "partnerPrompt": "Argue that publishing every uncertainty would prevent a timely decision. Ask which uncertainties must be disclosed, which decision can be revised, and what evidence would trigger a review.",
      "criteria": [
        "accurate listening and reconstruction",
        "spontaneous interaction",
        "nuance, prosody, register",
        "flexible grammar and lexical precision"
      ],
      "listeningSources": c2ReadingSources(['c2-r04', 'c2-r09', 'c2-r20', 'c2-r24'])
    },
    "writing": {
      "prompt": "Write a French article for an urban affairs journal entitled « Une ville plus fraîche, mais pour qui ? ». Use all four written documents to reconstruct the main disagreement. Distinguish observed conditions, projected outcomes and policy preferences, then defend your position and propose safeguards. Attribute claims precisely.",
      "target": "700–850 words",
      "criteria": [
        "source comprehension and synthesis",
        "argument structure and critical insight",
        "stylistic range and precision",
        "register, cohesion and grammar"
      ]
    }
  }
};
