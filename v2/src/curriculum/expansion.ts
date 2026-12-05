import {examplesFor} from './examples-data.ts';
import type {Unit} from './catalog.ts';
// Append-only content: existing IDs and lesson assignments are immutable.
export const expansion = [
  {
    "id": 450,
    "category": "السفر والحياة",
    "english": "Breakfast",
    "arabic": "وجبة الإفطار",
    "wordType": "Noun"
  },
  {
    "id": 451,
    "category": "السفر والحياة",
    "english": "Water",
    "arabic": "ماء",
    "wordType": "Noun"
  },
  {
    "id": 452,
    "category": "السفر والحياة",
    "english": "Shop",
    "arabic": "متجر",
    "wordType": "Noun"
  },
  {
    "id": 453,
    "category": "السفر والحياة",
    "english": "Bus",
    "arabic": "حافلة",
    "wordType": "Noun"
  },
  {
    "id": 454,
    "category": "السفر والحياة",
    "english": "Station",
    "arabic": "محطة",
    "wordType": "Noun"
  },
  {
    "id": 455,
    "category": "السفر والحياة",
    "english": "Tomorrow",
    "arabic": "غداً",
    "wordType": "Adverb"
  },
  {
    "id": 456,
    "category": "الأفعال",
    "english": "Bring",
    "arabic": "يحضر",
    "wordType": "Verb"
  },
  {
    "id": 457,
    "category": "الأفعال",
    "english": "Take",
    "arabic": "يأخذ",
    "wordType": "Verb"
  },
  {
    "id": 458,
    "category": "الأفعال",
    "english": "Buy",
    "arabic": "يشتري",
    "wordType": "Verb"
  },
  {
    "id": 459,
    "category": "الأفعال",
    "english": "Pay",
    "arabic": "يدفع",
    "wordType": "Verb"
  },
  {
    "id": 460,
    "category": "الأفعال",
    "english": "Meet",
    "arabic": "يقابل",
    "wordType": "Verb"
  },
  {
    "id": 461,
    "category": "الأفعال",
    "english": "Leave",
    "arabic": "يغادر",
    "wordType": "Verb"
  },
  {
    "id": 462,
    "category": "السفر والحياة",
    "english": "Boarding time",
    "arabic": "وقت الصعود إلى الطائرة",
    "wordType": "Phrase"
  },
  {
    "id": 463,
    "category": "السفر والحياة",
    "english": "Flight",
    "arabic": "رحلة جوية",
    "wordType": "Noun"
  },
  {
    "id": 464,
    "category": "السفر والحياة",
    "english": "Platform",
    "arabic": "رصيف محطة القطار",
    "wordType": "Noun"
  },
  {
    "id": 465,
    "category": "السفر والحياة",
    "english": "Itinerary",
    "arabic": "برنامج الرحلة",
    "wordType": "Noun"
  },
  {
    "id": 466,
    "category": "السفر والحياة",
    "english": "Cancellation",
    "arabic": "إلغاء",
    "wordType": "Noun"
  },
  {
    "id": 467,
    "category": "السفر والحياة",
    "english": "Luggage allowance",
    "arabic": "الوزن المسموح للأمتعة",
    "wordType": "Phrase"
  },
  {
    "id": 468,
    "category": "الدعم الفني",
    "english": "Reproduce",
    "arabic": "يعيد إحداث المشكلة",
    "wordType": "Verb"
  },
  {
    "id": 469,
    "category": "الدعم الفني",
    "english": "Isolate",
    "arabic": "يعزل",
    "wordType": "Verb"
  },
  {
    "id": 470,
    "category": "الدعم الفني",
    "english": "Logs",
    "arabic": "سجلات النظام",
    "wordType": "Noun"
  },
  {
    "id": 471,
    "category": "الدعم الفني",
    "english": "Escalate",
    "arabic": "يصعّد",
    "wordType": "Verb"
  },
  {
    "id": 472,
    "category": "الدعم الفني",
    "english": "Monitor",
    "arabic": "يراقب",
    "wordType": "Verb"
  },
  {
    "id": 473,
    "category": "الدعم الفني",
    "english": "Intervention",
    "arabic": "تدخل",
    "wordType": "Noun"
  },
  {
    "id": 474,
    "category": "المشاريع",
    "english": "Mitigation",
    "arabic": "الحد من المخاطر",
    "wordType": "Noun"
  },
  {
    "id": 475,
    "category": "المشاريع",
    "english": "Contingency",
    "arabic": "خطة بديلة للطوارئ",
    "wordType": "Noun"
  },
  {
    "id": 476,
    "category": "المشاريع",
    "english": "Constraint",
    "arabic": "قيد",
    "wordType": "Noun"
  },
  {
    "id": 477,
    "category": "المشاريع",
    "english": "Stakeholder",
    "arabic": "صاحب مصلحة",
    "wordType": "Noun"
  },
  {
    "id": 478,
    "category": "المشاريع",
    "english": "Handover",
    "arabic": "تسليم",
    "wordType": "Noun"
  },
  {
    "id": 479,
    "category": "المشاريع",
    "english": "Feasibility",
    "arabic": "جدوى",
    "wordType": "Noun"
  },
  {
    "id": 480,
    "category": "الروابط اللغوية",
    "english": "Notwithstanding",
    "arabic": "على الرغم من",
    "wordType": "Preposition / connector"
  },
  {
    "id": 481,
    "category": "الروابط اللغوية",
    "english": "Conversely",
    "arabic": "وعلى العكس",
    "wordType": "Adverb"
  },
  {
    "id": 482,
    "category": "الروابط اللغوية",
    "english": "Insofar as",
    "arabic": "بقدر ما",
    "wordType": "Conjunction"
  },
  {
    "id": 483,
    "category": "الروابط اللغوية",
    "english": "Albeit",
    "arabic": "وإن كان",
    "wordType": "Conjunction"
  },
  {
    "id": 484,
    "category": "الروابط اللغوية",
    "english": "Henceforth",
    "arabic": "من الآن فصاعداً",
    "wordType": "Adverb"
  },
  {
    "id": 485,
    "category": "الروابط اللغوية",
    "english": "By virtue of",
    "arabic": "بموجب",
    "wordType": "Preposition / phrase"
  },
  {
    "id": 486,
    "category": "المراسلات",
    "english": "Substantiate",
    "arabic": "يدعم بالأدلة",
    "wordType": "Verb"
  },
  {
    "id": 487,
    "category": "المراسلات",
    "english": "Elaborate",
    "arabic": "يفصّل",
    "wordType": "Verb"
  },
  {
    "id": 488,
    "category": "المراسلات",
    "english": "Reiterate",
    "arabic": "يكرر للتأكيد",
    "wordType": "Verb"
  },
  {
    "id": 489,
    "category": "المراسلات",
    "english": "Ambiguity",
    "arabic": "غموض",
    "wordType": "Noun"
  },
  {
    "id": 490,
    "category": "المراسلات",
    "english": "Discrepancy",
    "arabic": "تباين أو اختلاف",
    "wordType": "Noun"
  },
  {
    "id": 491,
    "category": "المراسلات",
    "english": "Convey",
    "arabic": "ينقل المعنى",
    "wordType": "Verb"
  },
  {
    "id": 492,
    "category": "المشاريع",
    "english": "Trade-off",
    "arabic": "مفاضلة",
    "wordType": "Noun"
  },
  {
    "id": 493,
    "category": "المشاريع",
    "english": "Viable",
    "arabic": "قابل للتنفيذ",
    "wordType": "Adjective"
  },
  {
    "id": 494,
    "category": "المشاريع",
    "english": "Prerequisite",
    "arabic": "متطلب مسبق",
    "wordType": "Noun"
  },
  {
    "id": 495,
    "category": "المشاريع",
    "english": "Accountability",
    "arabic": "المساءلة",
    "wordType": "Noun"
  },
  {
    "id": 496,
    "category": "المشاريع",
    "english": "Scrutiny",
    "arabic": "تمحيص دقيق",
    "wordType": "Noun"
  },
  {
    "id": 497,
    "category": "المشاريع",
    "english": "Contingent on",
    "arabic": "مشروط بـ",
    "wordType": "Phrase"
  }
].map(e=>({...e,get examples(){return examplesFor(e.id);}}));
export const expansionUnits:Unit[] = [
  {
    "id": "daily-basics",
    "category": "السفر والحياة",
    "level": "A1",
    "en": "Everyday essentials",
    "ar": "أساسيات الحياة اليومية",
    "lessons": [
      {
        "id": "daily-basics-1",
        "entryIds": [
          450,
          451,
          452,
          453,
          454,
          455
        ]
      }
    ]
  },
  {
    "id": "verbs-daily",
    "category": "الأفعال",
    "level": "A1",
    "en": "Everyday actions",
    "ar": "أفعال الحياة اليومية",
    "lessons": [
      {
        "id": "verbs-daily-1",
        "entryIds": [
          456,
          457,
          458,
          459,
          460,
          461
        ]
      }
    ]
  },
  {
    "id": "daily-travel",
    "category": "السفر والحياة",
    "level": "A2",
    "en": "Travel arrangements",
    "ar": "ترتيبات السفر",
    "lessons": [
      {
        "id": "daily-travel-1",
        "entryIds": [
          462,
          463,
          464,
          465,
          466,
          467
        ]
      }
    ]
  },
  {
    "id": "support-diagnostics",
    "category": "الدعم الفني",
    "level": "B1",
    "en": "Diagnostic evidence",
    "ar": "أدلة التشخيص",
    "lessons": [
      {
        "id": "support-diagnostics-1",
        "entryIds": [
          468,
          469,
          470,
          471,
          472,
          473
        ]
      }
    ]
  },
  {
    "id": "project-risk",
    "category": "المشاريع",
    "level": "B2",
    "en": "Risk and delivery",
    "ar": "المخاطر والتسليم",
    "lessons": [
      {
        "id": "project-risk-1",
        "entryIds": [
          474,
          475,
          476,
          477,
          478,
          479
        ]
      }
    ]
  },
  {
    "id": "advanced-connectors",
    "category": "الروابط اللغوية",
    "level": "C1",
    "en": "Advanced argument and contrast",
    "ar": "الربط المتقدم والحجاج",
    "lessons": [
      {
        "id": "advanced-connectors-1",
        "entryIds": [
          480,
          481,
          482,
          483,
          484,
          485
        ]
      }
    ]
  },
  {
    "id": "advanced-correspondence",
    "category": "المراسلات",
    "level": "C1",
    "en": "Precise professional communication",
    "ar": "المراسلات المهنية الدقيقة",
    "lessons": [
      {
        "id": "advanced-correspondence-1",
        "entryIds": [
          486,
          487,
          488,
          489,
          490,
          491
        ]
      }
    ]
  },
  {
    "id": "advanced-decisions",
    "category": "المشاريع",
    "level": "C1",
    "en": "Complex decisions",
    "ar": "القرارات المعقدة",
    "lessons": [
      {
        "id": "advanced-decisions-1",
        "entryIds": [
          492,
          493,
          494,
          495,
          496,
          497
        ]
      }
    ]
  }
];
