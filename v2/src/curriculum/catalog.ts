import {generalUnits} from './general-expansion.ts';
import {practicalUnits} from './practical-expansion.ts';
import {qualityUnits} from './quality-expansion.ts';
import {expansionUnits} from './expansion.ts';
export type CEFR='A1'|'A2'|'B1'|'B2'|'C1';
export type Lesson={id:string;entryIds:number[]};
export type Unit={id:string;category:string;level:CEFR;en:string;ar:string;lessons:Lesson[]};
// Provisional pedagogical levels; stable IDs independent of display order.
export const units:Unit[]=[
  {
    "id": "verbs-0",
    "category": "الأفعال",
    "level": "A1",
    "en": "Basic actions",
    "ar": "الإجراءات الأساسية",
    "lessons": [
      {
        "id": "verbs-0-1",
        "entryIds": [
          0,
          1,
          2,
          3,
          4,
          5
        ]
      },
      {
        "id": "verbs-0-2",
        "entryIds": [
          6,
          7,
          8,
          9
        ]
      }
    ]
  },
  {
    "id": "verbs-10",
    "category": "الأفعال",
    "level": "A2",
    "en": "System operations",
    "ar": "التشغيل",
    "lessons": [
      {
        "id": "verbs-10-1",
        "entryIds": [
          10,
          11,
          12,
          13,
          14,
          15
        ]
      },
      {
        "id": "verbs-10-2",
        "entryIds": [
          16,
          17,
          18,
          19
        ]
      }
    ]
  },
  {
    "id": "verbs-20",
    "category": "الأفعال",
    "level": "A2",
    "en": "Communication",
    "ar": "التواصل",
    "lessons": [
      {
        "id": "verbs-20-1",
        "entryIds": [
          20,
          21,
          22,
          23,
          24,
          25
        ]
      },
      {
        "id": "verbs-20-2",
        "entryIds": [
          26,
          27,
          28,
          29
        ]
      }
    ]
  },
  {
    "id": "verbs-30",
    "category": "الأفعال",
    "level": "B1",
    "en": "Processes",
    "ar": "الإجراءات",
    "lessons": [
      {
        "id": "verbs-30-1",
        "entryIds": [
          30,
          31,
          32,
          33,
          34,
          35
        ]
      },
      {
        "id": "verbs-30-2",
        "entryIds": [
          36,
          37,
          38,
          39
        ]
      }
    ]
  },
  {
    "id": "verbs-40",
    "category": "الأفعال",
    "level": "B2",
    "en": "Verification",
    "ar": "التحقق",
    "lessons": [
      {
        "id": "verbs-40-1",
        "entryIds": [
          40,
          41,
          42,
          43,
          44,
          45
        ]
      },
      {
        "id": "verbs-40-2",
        "entryIds": [
          46,
          47,
          48,
          49
        ]
      }
    ]
  },
  {
    "id": "support-50",
    "category": "الدعم الفني",
    "level": "A2",
    "en": "Problems",
    "ar": "المشكلات",
    "lessons": [
      {
        "id": "support-50-1",
        "entryIds": [
          50,
          51,
          52,
          53,
          54,
          55
        ]
      },
      {
        "id": "support-50-2",
        "entryIds": [
          56
        ]
      }
    ]
  },
  {
    "id": "support-57",
    "category": "الدعم الفني",
    "level": "B1",
    "en": "Diagnosis and solutions",
    "ar": "التشخيص والحلول",
    "lessons": [
      {
        "id": "support-57-1",
        "entryIds": [
          57,
          58,
          59,
          60,
          61,
          62
        ]
      },
      {
        "id": "support-57-2",
        "entryIds": [
          63,
          64,
          65
        ]
      }
    ]
  },
  {
    "id": "support-66",
    "category": "الدعم الفني",
    "level": "B1",
    "en": "Equipment and maintenance",
    "ar": "المعدات والصيانة",
    "lessons": [
      {
        "id": "support-66-1",
        "entryIds": [
          66,
          67,
          68,
          69,
          70,
          71
        ]
      },
      {
        "id": "support-66-2",
        "entryIds": [
          72,
          73,
          74,
          75,
          76
        ]
      }
    ]
  },
  {
    "id": "support-77",
    "category": "الدعم الفني",
    "level": "B2",
    "en": "Fault descriptions",
    "ar": "وصف الأعطال",
    "lessons": [
      {
        "id": "support-77-1",
        "entryIds": [
          77,
          78,
          79,
          80,
          81,
          82
        ]
      },
      {
        "id": "support-77-2",
        "entryIds": [
          83,
          84,
          85,
          86,
          87,
          88
        ]
      },
      {
        "id": "support-77-3",
        "entryIds": [
          89,
          90,
          91
        ]
      }
    ]
  },
  {
    "id": "support-92",
    "category": "الدعم الفني",
    "level": "B2",
    "en": "Electrical faults",
    "ar": "الأعطال الكهربائية",
    "lessons": [
      {
        "id": "support-92-1",
        "entryIds": [
          92,
          93,
          94,
          95,
          96,
          97
        ]
      },
      {
        "id": "support-92-2",
        "entryIds": [
          98,
          99
        ]
      }
    ]
  },
  {
    "id": "network-180",
    "category": "الشبكات",
    "level": "A2",
    "en": "Network basics",
    "ar": "أساسيات الشبكات",
    "lessons": [
      {
        "id": "network-180-1",
        "entryIds": [
          180,
          181,
          182,
          183,
          184
        ]
      }
    ]
  },
  {
    "id": "network-185",
    "category": "الشبكات",
    "level": "B1",
    "en": "Access and security",
    "ar": "الوصول والأمان",
    "lessons": [
      {
        "id": "network-185-1",
        "entryIds": [
          185,
          186,
          187,
          188,
          189,
          190
        ]
      },
      {
        "id": "network-185-2",
        "entryIds": [
          191,
          192,
          193,
          194,
          195,
          196
        ]
      },
      {
        "id": "network-185-3",
        "entryIds": [
          197,
          198,
          199
        ]
      }
    ]
  },
  {
    "id": "network-200",
    "category": "الشبكات",
    "level": "B1",
    "en": "System services",
    "ar": "خدمات النظام",
    "lessons": [
      {
        "id": "network-200-1",
        "entryIds": [
          200,
          201,
          202,
          203,
          204,
          205
        ]
      },
      {
        "id": "network-200-2",
        "entryIds": [
          206,
          207,
          208,
          209
        ]
      }
    ]
  },
  {
    "id": "network-210",
    "category": "الشبكات",
    "level": "B2",
    "en": "System diagnostics",
    "ar": "تشخيص النظام",
    "lessons": [
      {
        "id": "network-210-1",
        "entryIds": [
          210,
          211,
          212,
          213,
          214,
          215
        ]
      },
      {
        "id": "network-210-2",
        "entryIds": [
          216,
          217,
          218,
          219
        ]
      }
    ]
  },
  {
    "id": "projects-220",
    "category": "المشاريع",
    "level": "A2",
    "en": "Tasks and status",
    "ar": "المهام والحالة",
    "lessons": [
      {
        "id": "projects-220-1",
        "entryIds": [
          220,
          221,
          222,
          223,
          224,
          225
        ]
      },
      {
        "id": "projects-220-2",
        "entryIds": [
          226,
          227,
          228
        ]
      }
    ]
  },
  {
    "id": "projects-229",
    "category": "المشاريع",
    "level": "B1",
    "en": "Planning",
    "ar": "التخطيط",
    "lessons": [
      {
        "id": "projects-229-1",
        "entryIds": [
          229,
          230,
          231,
          232,
          233,
          234
        ]
      },
      {
        "id": "projects-229-2",
        "entryIds": [
          235,
          236,
          237,
          238
        ]
      }
    ]
  },
  {
    "id": "projects-239",
    "category": "المشاريع",
    "level": "B2",
    "en": "Coordination and delivery",
    "ar": "التنسيق والتسليم",
    "lessons": [
      {
        "id": "projects-239-1",
        "entryIds": [
          239,
          240,
          241,
          242,
          243,
          244
        ]
      },
      {
        "id": "projects-239-2",
        "entryIds": [
          245,
          246,
          247,
          248,
          249
        ]
      }
    ]
  },
  {
    "id": "mail-250",
    "category": "المراسلات",
    "level": "A2",
    "en": "Requests and support",
    "ar": "الطلبات والدعم",
    "lessons": [
      {
        "id": "mail-250-1",
        "entryIds": [
          250,
          251,
          252,
          253,
          254,
          255
        ]
      },
      {
        "id": "mail-250-2",
        "entryIds": [
          256,
          257,
          258,
          259,
          260,
          261
        ]
      }
    ]
  },
  {
    "id": "mail-262",
    "category": "المراسلات",
    "level": "B1",
    "en": "Meetings and instructions",
    "ar": "الاجتماعات والتعليمات",
    "lessons": [
      {
        "id": "mail-262-1",
        "entryIds": [
          262,
          263,
          264,
          265,
          266,
          267
        ]
      },
      {
        "id": "mail-262-2",
        "entryIds": [
          268,
          269,
          270,
          271,
          272,
          273
        ]
      },
      {
        "id": "mail-262-3",
        "entryIds": [
          274,
          275,
          276
        ]
      }
    ]
  },
  {
    "id": "mail-277",
    "category": "المراسلات",
    "level": "B1",
    "en": "Follow-up",
    "ar": "المتابعة",
    "lessons": [
      {
        "id": "mail-277-1",
        "entryIds": [
          277,
          278,
          279,
          280,
          281,
          282
        ]
      },
      {
        "id": "mail-277-2",
        "entryIds": [
          283,
          284,
          285,
          286,
          287,
          288
        ]
      }
    ]
  },
  {
    "id": "mail-289",
    "category": "المراسلات",
    "level": "B2",
    "en": "Professional expressions",
    "ar": "التعبيرات المهنية",
    "lessons": [
      {
        "id": "mail-289-1",
        "entryIds": [
          289,
          290,
          291,
          292,
          293,
          294
        ]
      },
      {
        "id": "mail-289-2",
        "entryIds": [
          295,
          296,
          297,
          298,
          299
        ]
      }
    ]
  },
  {
    "id": "connectors-300",
    "category": "الروابط اللغوية",
    "level": "B1",
    "en": "Cause and contrast",
    "ar": "السبب والمقارنة",
    "lessons": [
      {
        "id": "connectors-300-1",
        "entryIds": [
          300,
          301,
          302,
          303,
          304,
          305
        ]
      },
      {
        "id": "connectors-300-2",
        "entryIds": [
          306,
          307
        ]
      }
    ]
  },
  {
    "id": "connectors-308",
    "category": "الروابط اللغوية",
    "level": "A2",
    "en": "Addition and time",
    "ar": "الإضافة والزمن",
    "lessons": [
      {
        "id": "connectors-308-1",
        "entryIds": [
          308,
          309,
          310,
          311,
          312,
          313
        ]
      },
      {
        "id": "connectors-308-2",
        "entryIds": [
          314,
          315,
          316,
          317,
          318,
          319
        ]
      }
    ]
  },
  {
    "id": "connectors-320",
    "category": "الروابط اللغوية",
    "level": "B1",
    "en": "Precision and frequency",
    "ar": "الدقة والتكرار",
    "lessons": [
      {
        "id": "connectors-320-1",
        "entryIds": [
          320,
          321,
          322,
          323,
          324,
          325
        ]
      },
      {
        "id": "connectors-320-2",
        "entryIds": [
          326,
          327,
          328,
          329
        ]
      }
    ]
  },
  {
    "id": "code-330",
    "category": "البرمجة",
    "level": "B1",
    "en": "Version control",
    "ar": "إدارة الإصدارات",
    "lessons": [
      {
        "id": "code-330-1",
        "entryIds": [
          330,
          331,
          332,
          333,
          334,
          335
        ]
      },
      {
        "id": "code-330-2",
        "entryIds": [
          336,
          337,
          338,
          339
        ]
      }
    ]
  },
  {
    "id": "code-340",
    "category": "البرمجة",
    "level": "B1",
    "en": "Data processing",
    "ar": "معالجة البيانات",
    "lessons": [
      {
        "id": "code-340-1",
        "entryIds": [
          340,
          341,
          342,
          343,
          344,
          345
        ]
      },
      {
        "id": "code-340-2",
        "entryIds": [
          346,
          347,
          348,
          349,
          350
        ]
      }
    ]
  },
  {
    "id": "code-351",
    "category": "البرمجة",
    "level": "B2",
    "en": "Interfaces and infrastructure",
    "ar": "الواجهات والبنية التحتية",
    "lessons": [
      {
        "id": "code-351-1",
        "entryIds": [
          351,
          352,
          353,
          354,
          355,
          356
        ]
      },
      {
        "id": "code-351-2",
        "entryIds": [
          357,
          358
        ]
      }
    ]
  },
  {
    "id": "code-359",
    "category": "البرمجة",
    "level": "B2",
    "en": "Quality and architecture",
    "ar": "الجودة والمعمارية",
    "lessons": [
      {
        "id": "code-359-1",
        "entryIds": [
          359,
          360,
          361,
          362,
          363,
          364
        ]
      },
      {
        "id": "code-359-2",
        "entryIds": [
          365,
          366,
          367,
          368,
          369
        ]
      }
    ]
  },
  {
    "id": "travel-370",
    "category": "السفر والحياة",
    "level": "A2",
    "en": "Travel arrangements",
    "ar": "ترتيبات السفر",
    "lessons": [
      {
        "id": "travel-370-1",
        "entryIds": [
          370,
          371,
          372,
          373,
          374
        ]
      }
    ]
  },
  {
    "id": "travel-375",
    "category": "السفر والحياة",
    "level": "A2",
    "en": "Payments and shopping",
    "ar": "الدفع والتسوق",
    "lessons": [
      {
        "id": "travel-375-1",
        "entryIds": [
          375,
          376,
          377,
          378,
          379,
          380
        ]
      },
      {
        "id": "travel-375-2",
        "entryIds": [
          381
        ]
      }
    ]
  },
  {
    "id": "travel-382",
    "category": "السفر والحياة",
    "level": "A2",
    "en": "Directions",
    "ar": "الاتجاهات",
    "lessons": [
      {
        "id": "travel-382-1",
        "entryIds": [
          382,
          383,
          384,
          385,
          386,
          387
        ]
      },
      {
        "id": "travel-382-2",
        "entryIds": [
          388
        ]
      }
    ]
  },
  {
    "id": "travel-389",
    "category": "السفر والحياة",
    "level": "B1",
    "en": "Preferences and services",
    "ar": "التفضيلات والخدمات",
    "lessons": [
      {
        "id": "travel-389-1",
        "entryIds": [
          389,
          390,
          391,
          392,
          393,
          394
        ]
      },
      {
        "id": "travel-389-2",
        "entryIds": [
          395,
          396,
          397,
          398,
          399
        ]
      }
    ]
  },
  {
    "id": "sentences-400",
    "category": "الجمل العملية",
    "level": "B1",
    "en": "Describe issues",
    "ar": "وصف المشكلات",
    "lessons": [
      {
        "id": "sentences-400-1",
        "entryIds": [
          400,
          401,
          402,
          403,
          404,
          405
        ]
      },
      {
        "id": "sentences-400-2",
        "entryIds": [
          406,
          407,
          408,
          409
        ]
      }
    ]
  },
  {
    "id": "sentences-410",
    "category": "الجمل العملية",
    "level": "B1",
    "en": "Report actions",
    "ar": "تقرير الإجراءات",
    "lessons": [
      {
        "id": "sentences-410-1",
        "entryIds": [
          410,
          411,
          412,
          413,
          414,
          415
        ]
      },
      {
        "id": "sentences-410-2",
        "entryIds": [
          416,
          417,
          418,
          419
        ]
      }
    ]
  },
  {
    "id": "sentences-420",
    "category": "الجمل العملية",
    "level": "B1",
    "en": "Request support",
    "ar": "طلب الدعم",
    "lessons": [
      {
        "id": "sentences-420-1",
        "entryIds": [
          420,
          421,
          422,
          423,
          424,
          425
        ]
      },
      {
        "id": "sentences-420-2",
        "entryIds": [
          426,
          427,
          428,
          429
        ]
      }
    ]
  },
  {
    "id": "sentences-430",
    "category": "الجمل العملية",
    "level": "B2",
    "en": "Status updates",
    "ar": "تحديث الحالة",
    "lessons": [
      {
        "id": "sentences-430-1",
        "entryIds": [
          430,
          431,
          432,
          433,
          434,
          435
        ]
      },
      {
        "id": "sentences-430-2",
        "entryIds": [
          436,
          437,
          438,
          439
        ]
      }
    ]
  },
  {
    "id": "sentences-440",
    "category": "الجمل العملية",
    "level": "A2",
    "en": "Conversation",
    "ar": "المحادثة",
    "lessons": [
      {
        "id": "sentences-440-1",
        "entryIds": [
          440,
          441,
          442,
          443,
          444,
          445
        ]
      },
      {
        "id": "sentences-440-2",
        "entryIds": [
          446,
          447,
          448,
          449
        ]
      }
    ]
  }
,...expansionUnits,...qualityUnits,...practicalUnits,...generalUnits];
export const levels:CEFR[]=['A1','A2','B1','B2','C1'];
export function unitsFor(category:string,level?:CEFR){return units.filter(u=>u.category===category&&(!level||u.level===level)).sort((a,b)=>levels.indexOf(a.level)-levels.indexOf(b.level));}
export function coverage(ids:number[],reviewed:ReadonlySet<number>){return ids.length?Math.round(ids.filter(id=>reviewed.has(id)).length/ids.length*100):0;}
