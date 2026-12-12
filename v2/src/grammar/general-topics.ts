import type {GrammarTopic} from './content.ts';
// Additive topics; no prior topic or answer index changes.
export const generalGrammarTopics:GrammarTopic[]=[
  {
    "id": "general-there-is",
    "level": "A1",
    "en": "There is and there are",
    "ar": "التعبير عن وجود الأشياء",
    "explainEn": "Use there is before a singular countable noun or an uncountable noun, and there are before plural nouns. In questions put is or are before there.",
    "explainAr": "نستخدم there is مع اسم مفرد معدود أو اسم غير معدود، وthere are مع أسماء الجمع. في السؤال نقدّم is أو are على there.",
    "formula": "There is + singular/uncountable; There are + plural",
    "examples": [
      {
        "en": "There is a chair in the kitchen.",
        "ar": "يوجد كرسي في المطبخ."
      },
      {
        "en": "There are two windows in the room.",
        "ar": "توجد نافذتان في الغرفة."
      }
    ],
    "mistake": {
      "wrong": "There are a book on the table.",
      "right": "There is a book on the table.",
      "en": "Use is with a singular noun.",
      "ar": "نستخدم is مع الاسم المفرد."
    },
    "questions": [
      {
        "prompt": "There ___ a garden behind the house.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": 0
      },
      {
        "prompt": "There ___ three chairs in the room.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": 1
      },
      {
        "prompt": "___ there a pharmacy nearby?",
        "options": [
          "Are",
          "Am",
          "Is"
        ],
        "answer": 2
      },
      {
        "prompt": "___ there any eggs in the fridge?",
        "options": [
          "Are",
          "Is",
          "Am"
        ],
        "answer": 0
      },
      {
        "prompt": "There ___ some milk in the glass.",
        "options": [
          "are",
          "is",
          "am"
        ],
        "answer": 1
      },
      {
        "prompt": "There ___ two books on the desk.",
        "options": [
          "am",
          "is",
          "are"
        ],
        "answer": 2
      },
      {
        "prompt": "There ___ not a bank on this street.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": 0
      },
      {
        "prompt": "There ___ five people in the kitchen.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "general-quantifiers",
    "level": "A2",
    "en": "Much, many and a lot of",
    "ar": "الكميات مع المعدود وغير المعدود",
    "explainEn": "Use many with plural countable nouns and much with uncountable nouns. A lot of works with both. How many asks about number; how much asks about quantity or price.",
    "explainAr": "نستخدم many مع الأسماء المعدودة في الجمع، وmuch مع غير المعدود. وتصلح a lot of مع النوعين. نستخدم How many للسؤال عن العدد وHow much للكمية أو السعر.",
    "formula": "How many + plural noun? / How much + uncountable noun?",
    "examples": [
      {
        "en": "How many books do you have?",
        "ar": "كم كتاباً لديك؟"
      },
      {
        "en": "There is a lot of rice in the bowl.",
        "ar": "يوجد الكثير من الأرز في الوعاء."
      }
    ],
    "mistake": {
      "wrong": "How much chairs are there?",
      "right": "How many chairs are there?",
      "en": "Chairs is a plural countable noun.",
      "ar": "chairs اسم معدود في الجمع."
    },
    "questions": [
      {
        "prompt": "How ___ apples are in the bag?",
        "options": [
          "many",
          "much",
          "a lot"
        ],
        "answer": 0
      },
      {
        "prompt": "How ___ water do you need?",
        "options": [
          "many",
          "much",
          "a few"
        ],
        "answer": 1
      },
      {
        "prompt": "We do not have ___ time.",
        "options": [
          "many",
          "a few",
          "much"
        ],
        "answer": 2
      },
      {
        "prompt": "There are ___ students in the hall.",
        "options": [
          "many",
          "much",
          "little"
        ],
        "answer": 0
      },
      {
        "prompt": "She does not drink ___ milk.",
        "options": [
          "many",
          "much",
          "a few"
        ],
        "answer": 1
      },
      {
        "prompt": "How ___ tickets did you buy?",
        "options": [
          "much",
          "little",
          "many"
        ],
        "answer": 2
      },
      {
        "prompt": "We have ___ food for everyone.",
        "options": [
          "a lot of",
          "many",
          "a few"
        ],
        "answer": 0
      },
      {
        "prompt": "How ___ does this coat cost?",
        "options": [
          "many",
          "much",
          "few"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "general-gerunds",
    "level": "B1",
    "en": "Gerunds and infinitives",
    "ar": "المصدر وصيغة ing",
    "explainEn": "Some verbs take an -ing complement (enjoy, avoid, finish, mind); others take to + base verb (want, decide, hope, agree). Learn the pattern with each verb.",
    "explainAr": "تتبع بعض الأفعال صيغة ing مثل enjoy وavoid وfinish وmind، وتتبع أفعال أخرى to ثم الفعل الأساسي مثل want وdecide وhope وagree. احفظ النمط مع كل فعل.",
    "formula": "enjoy/avoid + verb-ing; decide/want + to + base verb",
    "examples": [
      {
        "en": "I enjoy reading novels.",
        "ar": "أستمتع بقراءة الروايات."
      },
      {
        "en": "We decided to leave early.",
        "ar": "قررنا المغادرة مبكراً."
      }
    ],
    "mistake": {
      "wrong": "She enjoys to swim.",
      "right": "She enjoys swimming.",
      "en": "Enjoy takes an -ing complement.",
      "ar": "يتبع enjoy فعل بصيغة ing."
    },
    "questions": [
      {
        "prompt": "I enjoy ___ in the park.",
        "options": [
          "walking",
          "to walk",
          "walk"
        ],
        "answer": 0
      },
      {
        "prompt": "She decided ___ a new language.",
        "options": [
          "learning",
          "to learn",
          "learn"
        ],
        "answer": 1
      },
      {
        "prompt": "They avoid ___ during rush hour.",
        "options": [
          "to drive",
          "drive",
          "driving"
        ],
        "answer": 2
      },
      {
        "prompt": "We hope ___ you next week.",
        "options": [
          "to see",
          "seeing",
          "see"
        ],
        "answer": 0
      },
      {
        "prompt": "He finished ___ his homework.",
        "options": [
          "to do",
          "doing",
          "do"
        ],
        "answer": 1
      },
      {
        "prompt": "Do you mind ___ the window?",
        "options": [
          "open",
          "to open",
          "opening"
        ],
        "answer": 2
      },
      {
        "prompt": "They agreed ___ the cost.",
        "options": [
          "to share",
          "sharing",
          "share"
        ],
        "answer": 0
      },
      {
        "prompt": "I want ___ a new book.",
        "options": [
          "buying",
          "to buy",
          "buy"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "general-past-habits",
    "level": "B2",
    "en": "Used to, be used to and get used to",
    "ar": "العادات السابقة والاعتياد",
    "explainEn": "Used to + base verb describes a past state or habit that is no longer true. Be used to + noun or -ing means be accustomed to something. Get used to describes becoming accustomed.",
    "explainAr": "تصف used to مع الفعل الأساسي عادة أو حالة سابقة لم تعد قائمة. وتعني be used to مع اسم أو صيغة ing الاعتياد على شيء، بينما تصف get used to اكتساب الاعتياد.",
    "formula": "used to + base verb; be/get used to + noun/-ing",
    "examples": [
      {
        "en": "I used to live in a small village.",
        "ar": "كنت أعيش سابقاً في قرية صغيرة."
      },
      {
        "en": "She is used to working at night.",
        "ar": "هي معتادة على العمل ليلاً."
      }
    ],
    "mistake": {
      "wrong": "I am used to wake up early.",
      "right": "I am used to waking up early.",
      "en": "After be used to, use a noun or -ing.",
      "ar": "بعد be used to نستخدم اسماً أو صيغة ing."
    },
    "questions": [
      {
        "prompt": "I used to ___ near the sea.",
        "options": [
          "live",
          "living",
          "lived"
        ],
        "answer": 0
      },
      {
        "prompt": "She is used to ___ early.",
        "options": [
          "get up",
          "getting up",
          "got up"
        ],
        "answer": 1
      },
      {
        "prompt": "We are getting used to ___ in a new city.",
        "options": [
          "live",
          "lived",
          "living"
        ],
        "answer": 2
      },
      {
        "prompt": "He used to ___ a bike to school.",
        "options": [
          "ride",
          "riding",
          "rode"
        ],
        "answer": 0
      },
      {
        "prompt": "They are used to ___ cold weather.",
        "options": [
          "experience",
          "experiencing",
          "experienced"
        ],
        "answer": 1
      },
      {
        "prompt": "I am slowly getting used to ___ alone.",
        "options": [
          "work",
          "worked",
          "working"
        ],
        "answer": 2
      },
      {
        "prompt": "Did you use to ___ tennis?",
        "options": [
          "play",
          "playing",
          "played"
        ],
        "answer": 0
      },
      {
        "prompt": "She is not used to ___ in public.",
        "options": [
          "speak",
          "speaking",
          "spoke"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "general-concessive",
    "level": "C1",
    "en": "Concessive clauses and phrases",
    "ar": "التعبير عن التناقض والتنازل",
    "explainEn": "Although and even though introduce finite clauses; despite and in spite of normally take a noun phrase or an -ing form. Despite the fact that allows a finite clause. Do not use despite of.",
    "explainAr": "تتبع although وeven though جملة ذات فعل مصرّف، بينما تتبع despite وin spite of عادة عبارة اسمية أو صيغة ing. وتسمح despite the fact that بجملة كاملة. لا نقول despite of.",
    "formula": "Although + clause; despite/in spite of + noun or -ing",
    "examples": [
      {
        "en": "Although the evidence was limited, the study was useful.",
        "ar": "رغم محدودية الأدلة، كانت الدراسة مفيدة."
      },
      {
        "en": "Despite facing criticism, she defended her proposal.",
        "ar": "رغم مواجهتها النقد، دافعت عن مقترحها."
      }
    ],
    "mistake": {
      "wrong": "Despite of the delay, we continued.",
      "right": "Despite the delay, we continued.",
      "en": "Despite is not followed by of.",
      "ar": "لا يأتي of بعد despite."
    },
    "questions": [
      {
        "prompt": "___ the rain, we continued walking.",
        "options": [
          "Despite",
          "Although",
          "Even though"
        ],
        "answer": 0
      },
      {
        "prompt": "___ it was raining, we continued walking.",
        "options": [
          "Despite",
          "Although",
          "In spite of"
        ],
        "answer": 1
      },
      {
        "prompt": "She succeeded in spite of ___ limited resources.",
        "options": [
          "have",
          "had",
          "having"
        ],
        "answer": 2
      },
      {
        "prompt": "Despite ___ criticism, she defended her proposal.",
        "options": [
          "facing",
          "face",
          "faced"
        ],
        "answer": 0
      },
      {
        "prompt": "Even though the task ___ difficult, they completed it.",
        "options": [
          "being",
          "was",
          "be"
        ],
        "answer": 1
      },
      {
        "prompt": "In spite ___ the delay, everyone arrived safely.",
        "options": [
          "at",
          "to",
          "of"
        ],
        "answer": 2
      },
      {
        "prompt": "Despite the fact ___ the sample was small, the findings were useful.",
        "options": [
          "that",
          "what",
          "of"
        ],
        "answer": 0
      },
      {
        "prompt": "___ he disagreed, he listened carefully.",
        "options": [
          "Despite",
          "Even though",
          "In spite of"
        ],
        "answer": 1
      }
    ]
  }
];
