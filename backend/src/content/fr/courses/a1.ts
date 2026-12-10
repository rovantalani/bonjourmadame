import type { Course } from '../../../types/courses';

export const courseA1: Course = {
  "level": "A1",
  "title": "French A1 — First Steps in French",
  "description": "Seven progressive units for English-speaking beginners, with reading-first grammar and guided communication.",
  "color": "var(--course-a1)",
  "textColor": "var(--level-a1-text)",
  "units": [
    {
      "number": 1,
      "title": "Faire connaissance"
    },
    {
      "number": 2,
      "title": "Les gens autour de moi"
    },
    {
      "number": 3,
      "title": "Au fil de la journée"
    },
    {
      "number": 4,
      "title": "Chez moi, dans mon quartier"
    },
    {
      "number": 5,
      "title": "À table et dans les magasins"
    },
    {
      "number": 6,
      "title": "Sortir et faire des projets"
    },
    {
      "number": 7,
      "title": "En route et se débrouiller"
    },
    {
      "number": 8,
      "title": "FINAL EXAM",
      "kind": "final-exam"
    }
  ],
  "steps": [
    {
      "id": "fr-a1-alphabet-and-numbers",
      "title": "French letters, sounds and numbers",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-alphabet-and-numbers",
      "path": "/lectures/grammar/a1-alphabet-and-numbers",
      "unit": 1
    },
    {
      "id": "a1-vocab-a1-first-contact",
      "title": "Greetings and classroom survival",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-first-contact",
      "path": "/vocabulary/a1-first-contact",
      "unit": 1
    },
    {
      "id": "a1-reading-a1-r01",
      "title": "Reading: Welcome to the neighbourhood centre",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r01",
      "path": "/lectures/reading/a1-r01",
      "unit": 1
    },
    {
      "id": "a1-reading-vocab-a1-r01",
      "title": "Reading vocabulary: Welcome to the neighbourhood centre",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r01",
      "path": "/vocabulary/a1-r01",
      "unit": 1
    },
    {
      "id": "a1-grammar-a1-g01",
      "title": "Personal pronouns, être and c’est",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g01",
      "path": "/lectures/grammar/a1-g01",
      "unit": 1
    },
    {
      "id": "a1-verb-etre",
      "title": "Verb: etre",
      "module": "verbs",
      "type": "verbs",
      "contentId": "etre",
      "path": "/verbs/etre/learn",
      "unit": 1
    },
    {
      "id": "a1-vocab-a1-numbers",
      "title": "Numbers 0–100",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-numbers",
      "path": "/vocabulary/a1-numbers",
      "unit": 1
    },
    {
      "id": "a1-reading-a1-r02",
      "title": "Reading: An enrolment card",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r02",
      "path": "/lectures/reading/a1-r02",
      "unit": 1
    },
    {
      "id": "a1-reading-vocab-a1-r02",
      "title": "Reading vocabulary: An enrolment card",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r02",
      "path": "/vocabulary/a1-r02",
      "unit": 1
    },
    {
      "id": "a1-grammar-a1-g02",
      "title": "Avoir, age and contact details",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g02",
      "path": "/lectures/grammar/a1-g02",
      "unit": 1
    },
    {
      "id": "a1-verb-avoir",
      "title": "Verb: avoir",
      "module": "verbs",
      "type": "verbs",
      "contentId": "avoir",
      "path": "/verbs/avoir/learn",
      "unit": 1
    },
    {
      "id": "a1-vocab-a1-countries-languages",
      "title": "Countries and languages",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-countries-languages",
      "path": "/vocabulary/a1-countries-languages",
      "unit": 1
    },
    {
      "id": "a1-reading-a1-r03",
      "title": "Reading: A note for new learners",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r03",
      "path": "/lectures/reading/a1-r03",
      "unit": 1
    },
    {
      "id": "a1-reading-vocab-a1-r03",
      "title": "Reading vocabulary: A note for new learners",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r03",
      "path": "/vocabulary/a1-r03",
      "unit": 1
    },
    {
      "id": "a1-grammar-a1-g03",
      "title": "Noun gender, articles and plural",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g03",
      "path": "/lectures/grammar/a1-g03",
      "unit": 1
    },
    {
      "id": "a1-phrases-a1-phrases-u1",
      "title": "Starting conversations",
      "module": "lectures",
      "type": "phrases",
      "contentId": "a1-phrases-u1",
      "path": "/lectures/phrases/a1-phrases-u1",
      "unit": 1
    },
    {
      "id": "a1-reading-a1-r04",
      "title": "Reading: A first message to a classmate",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r04",
      "path": "/lectures/reading/a1-r04",
      "unit": 1
    },
    {
      "id": "a1-reading-vocab-a1-r04",
      "title": "Reading vocabulary: A first message to a classmate",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r04",
      "path": "/vocabulary/a1-r04",
      "unit": 1
    },
    {
      "id": "fr-a1-exam-1",
      "title": "Unit 1 exam",
      "module": "exams",
      "type": "exams",
      "contentId": "a1-exam-1",
      "path": "/exams/1",
      "unit": 1,
      "available": true,
      "isDemo": false,
      "progressVersion": 2
    },
    {
      "id": "a1-vocab-a1-family-relations",
      "title": "Family and relationships",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-family-relations",
      "path": "/vocabulary/a1-family-relations",
      "unit": 2
    },
    {
      "id": "a1-reading-a1-r05",
      "title": "Reading: Three volunteers at the association",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r05",
      "path": "/lectures/reading/a1-r05",
      "unit": 2
    },
    {
      "id": "a1-reading-vocab-a1-r05",
      "title": "Reading vocabulary: Three volunteers at the association",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r05",
      "path": "/vocabulary/a1-r05",
      "unit": 2
    },
    {
      "id": "a1-grammar-a1-g04",
      "title": "Regular -er verbs in the present",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g04",
      "path": "/lectures/grammar/a1-g04",
      "unit": 2
    },
    {
      "id": "a1-verb-parler",
      "title": "Verb: parler",
      "module": "verbs",
      "type": "verbs",
      "contentId": "a1-parler",
      "path": "/verbs/a1-parler/learn",
      "unit": 2
    },
    {
      "id": "a1-vocab-a1-occupations",
      "title": "Work and studies",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-occupations",
      "path": "/vocabulary/a1-occupations",
      "unit": 2
    },
    {
      "id": "a1-reading-a1-r06",
      "title": "Reading: Whose bag is this?",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r06",
      "path": "/lectures/reading/a1-r06",
      "unit": 2
    },
    {
      "id": "a1-reading-vocab-a1-r06",
      "title": "Reading vocabulary: Whose bag is this?",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r06",
      "path": "/vocabulary/a1-r06",
      "unit": 2
    },
    {
      "id": "a1-grammar-a1-g05",
      "title": "Possessive determiners",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g05",
      "path": "/lectures/grammar/a1-g05",
      "unit": 2
    },
    {
      "id": "a1-vocab-a1-personal-descriptions",
      "title": "Appearance and personality",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-personal-descriptions",
      "path": "/vocabulary/a1-personal-descriptions",
      "unit": 2
    },
    {
      "id": "a1-reading-a1-r07",
      "title": "Reading: Meet the neighbours",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r07",
      "path": "/lectures/reading/a1-r07",
      "unit": 2
    },
    {
      "id": "a1-reading-vocab-a1-r07",
      "title": "Reading vocabulary: Meet the neighbours",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r07",
      "path": "/vocabulary/a1-r07",
      "unit": 2
    },
    {
      "id": "a1-grammar-a1-g06",
      "title": "Adjective agreement and position",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g06",
      "path": "/lectures/grammar/a1-g06",
      "unit": 2
    },
    {
      "id": "a1-phrases-a1-phrases-u2",
      "title": "Introducing people",
      "module": "lectures",
      "type": "phrases",
      "contentId": "a1-phrases-u2",
      "path": "/lectures/phrases/a1-phrases-u2",
      "unit": 2
    },
    {
      "id": "a1-reading-a1-r08",
      "title": "Reading: A language-exchange partner",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r08",
      "path": "/lectures/reading/a1-r08",
      "unit": 2
    },
    {
      "id": "a1-reading-vocab-a1-r08",
      "title": "Reading vocabulary: A language-exchange partner",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r08",
      "path": "/vocabulary/a1-r08",
      "unit": 2
    },
    {
      "id": "fr-a1-exam-2",
      "title": "Unit 2 exam",
      "module": "exams",
      "type": "exams",
      "contentId": "a1-exam-2",
      "path": "/exams/2",
      "unit": 2,
      "available": true,
      "isDemo": false,
      "progressVersion": 2
    },
    {
      "id": "a1-vocab-a1-calendar",
      "title": "Calendar and dates",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-calendar",
      "path": "/vocabulary/a1-calendar",
      "unit": 3
    },
    {
      "id": "a1-reading-a1-r09",
      "title": "Reading: Wednesday at the community centre",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r09",
      "path": "/lectures/reading/a1-r09",
      "unit": 3
    },
    {
      "id": "a1-reading-vocab-a1-r09",
      "title": "Reading vocabulary: Wednesday at the community centre",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r09",
      "path": "/vocabulary/a1-r09",
      "unit": 3
    },
    {
      "id": "a1-grammar-a1-g07",
      "title": "Dates, times and schedules",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g07",
      "path": "/lectures/grammar/a1-g07",
      "unit": 3
    },
    {
      "id": "a1-verb-faire",
      "title": "Verb: faire",
      "module": "verbs",
      "type": "verbs",
      "contentId": "faire",
      "path": "/verbs/faire/learn",
      "unit": 3
    },
    {
      "id": "a1-vocab-a1-time-frequency",
      "title": "Time and frequency",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-time-frequency",
      "path": "/vocabulary/a1-time-frequency",
      "unit": 3
    },
    {
      "id": "a1-reading-a1-r10",
      "title": "Reading: Not free on Thursday",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r10",
      "path": "/lectures/reading/a1-r10",
      "unit": 3
    },
    {
      "id": "a1-reading-vocab-a1-r10",
      "title": "Reading vocabulary: Not free on Thursday",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r10",
      "path": "/vocabulary/a1-r10",
      "unit": 3
    },
    {
      "id": "a1-grammar-a1-g08",
      "title": "Present-tense negation",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g08",
      "path": "/lectures/grammar/a1-g08",
      "unit": 3
    },
    {
      "id": "a1-verb-prendre",
      "title": "Verb: prendre",
      "module": "verbs",
      "type": "verbs",
      "contentId": "a1-prendre",
      "path": "/verbs/a1-prendre/learn",
      "unit": 3
    },
    {
      "id": "a1-vocab-a1-daily-routine",
      "title": "Daily actions",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-daily-routine",
      "path": "/vocabulary/a1-daily-routine",
      "unit": 3
    },
    {
      "id": "a1-reading-a1-r11",
      "title": "Reading: A morning routine",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r11",
      "path": "/lectures/reading/a1-r11",
      "unit": 3
    },
    {
      "id": "a1-reading-vocab-a1-r11",
      "title": "Reading vocabulary: A morning routine",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r11",
      "path": "/vocabulary/a1-r11",
      "unit": 3
    },
    {
      "id": "a1-grammar-a1-g09",
      "title": "Daily routines with pronominal verbs",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g09",
      "path": "/lectures/grammar/a1-g09",
      "unit": 3
    },
    {
      "id": "a1-phrases-a1-phrases-u3",
      "title": "Appointments and availability",
      "module": "lectures",
      "type": "phrases",
      "contentId": "a1-phrases-u3",
      "path": "/lectures/phrases/a1-phrases-u3",
      "unit": 3
    },
    {
      "id": "a1-reading-a1-r12",
      "title": "Reading: Two daily schedules",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r12",
      "path": "/lectures/reading/a1-r12",
      "unit": 3
    },
    {
      "id": "a1-reading-vocab-a1-r12",
      "title": "Reading vocabulary: Two daily schedules",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r12",
      "path": "/vocabulary/a1-r12",
      "unit": 3
    },
    {
      "id": "fr-a1-exam-3",
      "title": "Unit 3 exam",
      "module": "exams",
      "type": "exams",
      "contentId": "a1-exam-3",
      "path": "/exams/3",
      "unit": 3,
      "available": true,
      "isDemo": false,
      "progressVersion": 2
    },
    {
      "id": "a1-vocab-a1-rooms-furniture",
      "title": "Rooms and furniture",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-rooms-furniture",
      "path": "/vocabulary/a1-rooms-furniture",
      "unit": 4
    },
    {
      "id": "a1-reading-a1-r13",
      "title": "Reading: A studio for rent",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r13",
      "path": "/lectures/reading/a1-r13",
      "unit": 4
    },
    {
      "id": "a1-reading-vocab-a1-r13",
      "title": "Reading vocabulary: A studio for rent",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r13",
      "path": "/vocabulary/a1-r13",
      "unit": 4
    },
    {
      "id": "a1-grammar-a1-g10",
      "title": "There is / there are: il y a",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g10",
      "path": "/lectures/grammar/a1-g10",
      "unit": 4
    },
    {
      "id": "a1-verb-aller",
      "title": "Verb: aller",
      "module": "verbs",
      "type": "verbs",
      "contentId": "aller",
      "path": "/verbs/aller/learn",
      "unit": 4
    },
    {
      "id": "a1-vocab-a1-shops-services",
      "title": "Shops and public services",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-shops-services",
      "path": "/vocabulary/a1-shops-services",
      "unit": 4
    },
    {
      "id": "a1-reading-a1-r14",
      "title": "Reading: The building directory",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r14",
      "path": "/lectures/reading/a1-r14",
      "unit": 4
    },
    {
      "id": "a1-reading-vocab-a1-r14",
      "title": "Reading vocabulary: The building directory",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r14",
      "path": "/vocabulary/a1-r14",
      "unit": 4
    },
    {
      "id": "a1-grammar-a1-g11",
      "title": "Location and contracted articles",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g11",
      "path": "/lectures/grammar/a1-g11",
      "unit": 4
    },
    {
      "id": "a1-verb-venir",
      "title": "Verb: venir",
      "module": "verbs",
      "type": "verbs",
      "contentId": "venir",
      "path": "/verbs/venir/learn",
      "unit": 4
    },
    {
      "id": "a1-vocab-a1-street-landmarks",
      "title": "Streets and directions",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-street-landmarks",
      "path": "/vocabulary/a1-street-landmarks",
      "unit": 4
    },
    {
      "id": "a1-reading-a1-r15",
      "title": "Reading: Where is the library?",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r15",
      "path": "/lectures/reading/a1-r15",
      "unit": 4
    },
    {
      "id": "a1-reading-vocab-a1-r15",
      "title": "Reading vocabulary: Where is the library?",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r15",
      "path": "/vocabulary/a1-r15",
      "unit": 4
    },
    {
      "id": "a1-grammar-a1-g12",
      "title": "Asking basic questions",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g12",
      "path": "/lectures/grammar/a1-g12",
      "unit": 4
    },
    {
      "id": "a1-phrases-a1-phrases-u4",
      "title": "Asking where things are",
      "module": "lectures",
      "type": "phrases",
      "contentId": "a1-phrases-u4",
      "path": "/lectures/phrases/a1-phrases-u4",
      "unit": 4
    },
    {
      "id": "a1-reading-a1-r16",
      "title": "Reading: Our neighbourhood guide",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r16",
      "path": "/lectures/reading/a1-r16",
      "unit": 4
    },
    {
      "id": "a1-reading-vocab-a1-r16",
      "title": "Reading vocabulary: Our neighbourhood guide",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r16",
      "path": "/vocabulary/a1-r16",
      "unit": 4
    },
    {
      "id": "fr-a1-exam-4",
      "title": "Unit 4 exam",
      "module": "exams",
      "type": "exams",
      "contentId": "a1-exam-4",
      "path": "/exams/4",
      "unit": 4,
      "available": true,
      "isDemo": false,
      "progressVersion": 2
    },
    {
      "id": "a1-vocab-a1-food-measures",
      "title": "Food and measures",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-food-measures",
      "path": "/vocabulary/a1-food-measures",
      "unit": 5
    },
    {
      "id": "a1-reading-a1-r17",
      "title": "Reading: Shopping for dinner",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r17",
      "path": "/lectures/reading/a1-r17",
      "unit": 5
    },
    {
      "id": "a1-reading-vocab-a1-r17",
      "title": "Reading vocabulary: Shopping for dinner",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r17",
      "path": "/vocabulary/a1-r17",
      "unit": 5
    },
    {
      "id": "a1-grammar-a1-g13",
      "title": "Partitives, food and amounts",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g13",
      "path": "/lectures/grammar/a1-g13",
      "unit": 5
    },
    {
      "id": "a1-verb-vouloir",
      "title": "Verb: vouloir",
      "module": "verbs",
      "type": "verbs",
      "contentId": "a1-vouloir",
      "path": "/verbs/a1-vouloir/learn",
      "unit": 5
    },
    {
      "id": "a1-vocab-a1-colours-sizes",
      "title": "Clothing and colours",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-colours-sizes",
      "path": "/vocabulary/a1-colours-sizes",
      "unit": 5
    },
    {
      "id": "a1-reading-a1-r18",
      "title": "Reading: Which coat?",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r18",
      "path": "/lectures/reading/a1-r18",
      "unit": 5
    },
    {
      "id": "a1-reading-vocab-a1-r18",
      "title": "Reading vocabulary: Which coat?",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r18",
      "path": "/vocabulary/a1-r18",
      "unit": 5
    },
    {
      "id": "a1-grammar-a1-g14",
      "title": "Demonstratives: this, that and these",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g14",
      "path": "/lectures/grammar/a1-g14",
      "unit": 5
    },
    {
      "id": "a1-verb-pouvoir",
      "title": "Verb: pouvoir",
      "module": "verbs",
      "type": "verbs",
      "contentId": "a1-pouvoir",
      "path": "/verbs/a1-pouvoir/learn",
      "unit": 5
    },
    {
      "id": "a1-vocab-a1-paying-prices",
      "title": "Prices and payment",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-paying-prices",
      "path": "/vocabulary/a1-paying-prices",
      "unit": 5
    },
    {
      "id": "a1-reading-a1-r19",
      "title": "Reading: A table for two",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r19",
      "path": "/lectures/reading/a1-r19",
      "unit": 5
    },
    {
      "id": "a1-reading-vocab-a1-r19",
      "title": "Reading vocabulary: A table for two",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r19",
      "path": "/vocabulary/a1-r19",
      "unit": 5
    },
    {
      "id": "a1-grammar-a1-g15",
      "title": "Making requests with vouloir and pouvoir",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g15",
      "path": "/lectures/grammar/a1-g15",
      "unit": 5
    },
    {
      "id": "a1-phrases-a1-phrases-u5",
      "title": "Shopping and ordering politely",
      "module": "lectures",
      "type": "phrases",
      "contentId": "a1-phrases-u5",
      "path": "/lectures/phrases/a1-phrases-u5",
      "unit": 5
    },
    {
      "id": "a1-reading-a1-r20",
      "title": "Reading: A receipt and a message",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r20",
      "path": "/lectures/reading/a1-r20",
      "unit": 5
    },
    {
      "id": "a1-reading-vocab-a1-r20",
      "title": "Reading vocabulary: A receipt and a message",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r20",
      "path": "/vocabulary/a1-r20",
      "unit": 5
    },
    {
      "id": "fr-a1-exam-5",
      "title": "Unit 5 exam",
      "module": "exams",
      "type": "exams",
      "contentId": "a1-exam-5",
      "path": "/exams/5",
      "unit": 5,
      "available": true,
      "isDemo": false,
      "progressVersion": 2
    },
    {
      "id": "a1-vocab-a1-leisure",
      "title": "Sport and culture",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-leisure",
      "path": "/vocabulary/a1-leisure",
      "unit": 6
    },
    {
      "id": "a1-reading-a1-r21",
      "title": "Reading: Activities at the cultural centre",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r21",
      "path": "/lectures/reading/a1-r21",
      "unit": 6
    },
    {
      "id": "a1-reading-vocab-a1-r21",
      "title": "Reading vocabulary: Activities at the cultural centre",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r21",
      "path": "/vocabulary/a1-r21",
      "unit": 6
    },
    {
      "id": "a1-grammar-a1-g16",
      "title": "Likes, sports and activities",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g16",
      "path": "/lectures/grammar/a1-g16",
      "unit": 6
    },
    {
      "id": "a1-verb-devoir",
      "title": "Verb: devoir",
      "module": "verbs",
      "type": "verbs",
      "contentId": "a1-devoir",
      "path": "/verbs/a1-devoir/learn",
      "unit": 6
    },
    {
      "id": "a1-vocab-a1-weather-seasons",
      "title": "Weather and seasons",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-weather-seasons",
      "path": "/vocabulary/a1-weather-seasons",
      "unit": 6
    },
    {
      "id": "a1-reading-a1-r22",
      "title": "Reading: Plans for Saturday",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r22",
      "path": "/lectures/reading/a1-r22",
      "unit": 6
    },
    {
      "id": "a1-reading-vocab-a1-r22",
      "title": "Reading vocabulary: Plans for Saturday",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r22",
      "path": "/vocabulary/a1-r22",
      "unit": 6
    },
    {
      "id": "a1-grammar-a1-g17",
      "title": "Futur proche: immediate plans",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g17",
      "path": "/lectures/grammar/a1-g17",
      "unit": 6
    },
    {
      "id": "a1-reading-a1-r23",
      "title": "Reading: An invitation and a reply",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r23",
      "path": "/lectures/reading/a1-r23",
      "unit": 6
    },
    {
      "id": "a1-reading-vocab-a1-r23",
      "title": "Reading vocabulary: An invitation and a reply",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r23",
      "path": "/vocabulary/a1-r23",
      "unit": 6
    },
    {
      "id": "a1-grammar-a1-g18",
      "title": "Joining simple ideas",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g18",
      "path": "/lectures/grammar/a1-g18",
      "unit": 6
    },
    {
      "id": "a1-phrases-a1-phrases-u6",
      "title": "Invitations and arrangements",
      "module": "lectures",
      "type": "phrases",
      "contentId": "a1-phrases-u6",
      "path": "/lectures/phrases/a1-phrases-u6",
      "unit": 6
    },
    {
      "id": "a1-reading-a1-r24",
      "title": "Reading: An evening at the cinema",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r24",
      "path": "/lectures/reading/a1-r24",
      "unit": 6
    },
    {
      "id": "a1-reading-vocab-a1-r24",
      "title": "Reading vocabulary: An evening at the cinema",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r24",
      "path": "/vocabulary/a1-r24",
      "unit": 6
    },
    {
      "id": "fr-a1-exam-6",
      "title": "Unit 6 exam",
      "module": "exams",
      "type": "exams",
      "contentId": "a1-exam-6",
      "path": "/exams/6",
      "unit": 6,
      "available": true,
      "isDemo": false,
      "progressVersion": 2
    },
    {
      "id": "a1-vocab-a1-travel-essentials",
      "title": "Travel and accommodation",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-travel-essentials",
      "path": "/vocabulary/a1-travel-essentials",
      "unit": 7
    },
    {
      "id": "a1-reading-a1-r25",
      "title": "Reading: Platform change",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r25",
      "path": "/lectures/reading/a1-r25",
      "unit": 7
    },
    {
      "id": "a1-reading-vocab-a1-r25",
      "title": "Reading vocabulary: Platform change",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r25",
      "path": "/vocabulary/a1-r25",
      "unit": 7
    },
    {
      "id": "a1-grammar-a1-g19",
      "title": "Giving simple instructions: the imperative",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g19",
      "path": "/lectures/grammar/a1-g19",
      "unit": 7
    },
    {
      "id": "a1-verb-partir",
      "title": "Verb: partir",
      "module": "verbs",
      "type": "verbs",
      "contentId": "a1-partir",
      "path": "/verbs/a1-partir/learn",
      "unit": 7
    },
    {
      "id": "a1-vocab-a1-health-assistance",
      "title": "Health and basic assistance",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-health-assistance",
      "path": "/vocabulary/a1-health-assistance",
      "unit": 7
    },
    {
      "id": "a1-reading-a1-r26",
      "title": "Reading: A journey to Brussels",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r26",
      "path": "/lectures/reading/a1-r26",
      "unit": 7
    },
    {
      "id": "a1-reading-vocab-a1-r26",
      "title": "Reading vocabulary: A journey to Brussels",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r26",
      "path": "/vocabulary/a1-r26",
      "unit": 7
    },
    {
      "id": "a1-grammar-a1-g20",
      "title": "Travelling: en, à, de and destinations",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g20",
      "path": "/lectures/grammar/a1-g20",
      "unit": 7
    },
    {
      "id": "a1-reading-a1-r27",
      "title": "Reading: Postcard from Québec",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r27",
      "path": "/lectures/reading/a1-r27",
      "unit": 7
    },
    {
      "id": "a1-reading-vocab-a1-r27",
      "title": "Reading vocabulary: Postcard from Québec",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r27",
      "path": "/vocabulary/a1-r27",
      "unit": 7
    },
    {
      "id": "a1-grammar-a1-g21",
      "title": "First look at the passé composé",
      "module": "lectures",
      "type": "grammar",
      "contentId": "a1-g21",
      "path": "/lectures/grammar/a1-g21",
      "unit": 7
    },
    {
      "id": "a1-phrases-a1-phrases-u7",
      "title": "Transport and basic assistance",
      "module": "lectures",
      "type": "phrases",
      "contentId": "a1-phrases-u7",
      "path": "/lectures/phrases/a1-phrases-u7",
      "unit": 7
    },
    {
      "id": "a1-reading-a1-r28",
      "title": "Reading: At the pharmacy",
      "module": "lectures",
      "type": "reading",
      "contentId": "a1-r28",
      "path": "/lectures/reading/a1-r28",
      "unit": 7
    },
    {
      "id": "a1-reading-vocab-a1-r28",
      "title": "Reading vocabulary: At the pharmacy",
      "module": "vocabulary",
      "type": "vocabulary",
      "contentId": "a1-r28",
      "path": "/vocabulary/a1-r28",
      "unit": 7
    },
    {
      "id": "fr-a1-exam-7",
      "title": "Unit 7 exam",
      "module": "exams",
      "type": "exams",
      "contentId": "a1-exam-7",
      "path": "/exams/7",
      "unit": 7,
      "available": true,
      "isDemo": false,
      "progressVersion": 2
    },
    {
      "id": "fr-a1-exam-final",
      "title": "A1 final examination",
      "module": "exams",
      "type": "exams",
      "contentId": "a1-exam-final",
      "path": "/exams/final",
      "unit": 8,
      "available": true,
      "isDemo": false,
      "progressVersion": 2
    }
  ]
};
