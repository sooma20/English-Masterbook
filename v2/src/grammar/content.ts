import {generalGrammarTopics} from './general-topics.ts';
import {grammarExtraQuestions} from './extra-questions.ts';
import type {CEFR} from '../curriculum/catalog.ts';
export type GrammarQuestion={prompt:string;options:string[];answer:number};
export type GrammarTopic={id:string;level:CEFR;en:string;ar:string;explainEn:string;explainAr:string;formula:string;examples:{en:string;ar:string}[];mistake:{wrong:string;right:string;ar:string;en:string};questions:GrammarQuestion[]};
export const grammarTopicsV1:GrammarTopic[]=[
  {
    "id": "be",
    "level": "A1",
    "en": "Verb to be",
    "ar": "فعل الكينونة",
    "explainEn": "Use am with I, is with he/she/it, and are with you/we/they for states and identity. Put the verb before the subject in questions.",
    "explainAr": "نستخدم am مع I وis مع he/she/it وare مع you/we/they للتعريف بالهوية أو وصف الحالة. وفي السؤال نقدّم الفعل على الفاعل.",
    "formula": "Subject + am/is/are + complement; Am/Is/Are + subject + complement?",
    "examples": [
      {
        "en": "I am a technician.",
        "ar": "أنا فني."
      },
      {
        "en": "Are they ready?",
        "ar": "هل هم مستعدون؟"
      }
    ],
    "mistake": {
      "wrong": "She are ready.",
      "right": "She is ready.",
      "ar": "مع she نستخدم is.",
      "en": "Use is with she."
    },
    "questions": [
      {
        "prompt": "I ___ ready.",
        "options": [
          "am",
          "is",
          "are"
        ],
        "answer": 0
      },
      {
        "prompt": "___ he at work?",
        "options": [
          "Am",
          "Are",
          "Is"
        ],
        "answer": 2
      },
      {
        "prompt": "They ___ here.",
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
    "id": "present-simple",
    "level": "A1",
    "en": "Present Simple",
    "ar": "المضارع البسيط",
    "explainEn": "Use the present simple for routines and facts. Add -s or -es with he/she/it; use do/does for questions and negatives followed by the base verb.",
    "explainAr": "نستخدم المضارع البسيط للعادات والحقائق. نضيف s أو es مع المفرد الغائب، ونستخدم do أو does في السؤال والنفي مع الفعل الأساسي.",
    "formula": "Subject + base verb (-s/-es); Do/Does + subject + base verb?",
    "examples": [
      {
        "en": "I check the logs every morning.",
        "ar": "أفحص السجلات كل صباح."
      },
      {
        "en": "She works in Riyadh.",
        "ar": "تعمل في الرياض."
      }
    ],
    "mistake": {
      "wrong": "He work here.",
      "right": "He works here.",
      "ar": "نضيف s مع he في الإثبات.",
      "en": "Add -s with he in affirmative sentences."
    },
    "questions": [
      {
        "prompt": "She ___ every day.",
        "options": [
          "work",
          "works",
          "working"
        ],
        "answer": 1
      },
      {
        "prompt": "Does he ___ here?",
        "options": [
          "works",
          "working",
          "work"
        ],
        "answer": 2
      },
      {
        "prompt": "They ___ coffee every morning.",
        "options": [
          "drink",
          "drinks",
          "drinking"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "articles",
    "level": "A1",
    "en": "Articles",
    "ar": "أدوات التعريف والتنكير",
    "explainEn": "Use a/an for one nonspecific countable noun and the for a specific or already identified thing. Choose an before a vowel sound, not simply a vowel letter.",
    "explainAr": "نستخدم a/an مع اسم مفرد معدود غير محدد، وthe مع الشيء المحدد أو المعروف. نختار an قبل صوت صائت، بغض النظر عن الحرف المكتوب.",
    "formula": "a/an + singular countable noun; the + specific noun",
    "examples": [
      {
        "en": "I need a ticket.",
        "ar": "أحتاج إلى تذكرة."
      },
      {
        "en": "The ticket is on the desk.",
        "ar": "التذكرة على المكتب."
      }
    ],
    "mistake": {
      "wrong": "I need an USB cable.",
      "right": "I need a USB cable.",
      "ar": "USB تبدأ بصوت ساكن /y/.",
      "en": "USB begins with a consonant sound."
    },
    "questions": [
      {
        "prompt": "She is ___ engineer.",
        "options": [
          "a",
          "an",
          "some"
        ],
        "answer": 1
      },
      {
        "prompt": "I bought a phone. ___ phone is black.",
        "options": [
          "An",
          "A",
          "The"
        ],
        "answer": 2
      },
      {
        "prompt": "It is ___ university.",
        "options": [
          "a",
          "an",
          "some"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "pronouns",
    "level": "A1",
    "en": "Subject and object pronouns",
    "ar": "ضمائر الفاعل والمفعول",
    "explainEn": "Subject pronouns do the action; object pronouns receive it. Use my/your/his/her/our/their before a noun to show possession.",
    "explainAr": "تأتي ضمائر الفاعل في موقع الفاعل، وضمائر المفعول بعد الفعل أو حرف الجر. ونستخدم ضمائر الملكية الوصفية قبل الاسم.",
    "formula": "I/he/she/we/they + verb; verb + me/him/her/us/them",
    "examples": [
      {
        "en": "She called me.",
        "ar": "اتصلت بي."
      },
      {
        "en": "They sent us the file.",
        "ar": "أرسلوا لنا الملف."
      }
    ],
    "mistake": {
      "wrong": "Me work here.",
      "right": "I work here.",
      "ar": "نستخدم I فاعلاً.",
      "en": "Use I as the subject."
    },
    "questions": [
      {
        "prompt": "___ is my colleague. (female)",
        "options": [
          "She",
          "Her",
          "Him"
        ],
        "answer": 0
      },
      {
        "prompt": "Please send ___ the file. (I)",
        "options": [
          "I",
          "my",
          "me"
        ],
        "answer": 2
      },
      {
        "prompt": "This is ___ laptop. (we)",
        "options": [
          "us",
          "our",
          "we"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "past-simple",
    "level": "A2",
    "en": "Past Simple",
    "ar": "الماضي البسيط",
    "explainEn": "Use the past simple for completed past actions. Regular verbs take -ed; irregular verbs have their own forms. After did or didn't use the base verb.",
    "explainAr": "نستخدم الماضي البسيط لفعل انتهى في الماضي. الأفعال المنتظمة تأخذ ed وغير المنتظمة لها تصريف خاص. بعد did أو didn't نستخدم الفعل الأساسي.",
    "formula": "Subject + past verb; Did + subject + base verb?",
    "examples": [
      {
        "en": "We tested the device yesterday.",
        "ar": "اختبرنا الجهاز أمس."
      },
      {
        "en": "Did you see the message?",
        "ar": "هل رأيت الرسالة؟"
      }
    ],
    "mistake": {
      "wrong": "Did you checked it?",
      "right": "Did you check it?",
      "ar": "بعد did نستخدم المصدر.",
      "en": "After did, use the base form."
    },
    "questions": [
      {
        "prompt": "I ___ the file yesterday.",
        "options": [
          "send",
          "sent",
          "sending"
        ],
        "answer": 1
      },
      {
        "prompt": "Did she ___ the report?",
        "options": [
          "finished",
          "finishes",
          "finish"
        ],
        "answer": 2
      },
      {
        "prompt": "They ___ the door last night.",
        "options": [
          "fixed",
          "fix",
          "fixing"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "present-continuous",
    "level": "A2",
    "en": "Present Continuous",
    "ar": "المضارع المستمر",
    "explainEn": "Use am/is/are + -ing for actions happening now or temporary situations. Some state verbs such as know normally take the simple form.",
    "explainAr": "نستخدم am/is/are مع ing للأفعال الجارية الآن أو الحالات المؤقتة. أفعال الحالة مثل know تستعمل غالباً في الزمن البسيط.",
    "formula": "Subject + am/is/are + verb-ing",
    "examples": [
      {
        "en": "We are testing the system now.",
        "ar": "نختبر النظام الآن."
      },
      {
        "en": "She is working from home this week.",
        "ar": "تعمل من المنزل هذا الأسبوع."
      }
    ],
    "mistake": {
      "wrong": "They working now.",
      "right": "They are working now.",
      "ar": "لا بد من الفعل المساعد are.",
      "en": "Include the auxiliary are."
    },
    "questions": [
      {
        "prompt": "Look! It ___ raining.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": 0
      },
      {
        "prompt": "We are ___ the report now.",
        "options": [
          "write",
          "writes",
          "writing"
        ],
        "answer": 2
      },
      {
        "prompt": "I ___ waiting for the bus.",
        "options": [
          "is",
          "am",
          "are"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "future-will",
    "level": "A2",
    "en": "Future with will",
    "ar": "المستقبل باستخدام will",
    "explainEn": "Use will + base verb for predictions, promises and decisions made at the moment of speaking. Going to often expresses an existing intention.",
    "explainAr": "نستخدم will مع الفعل الأساسي للتوقعات والوعود والقرارات اللحظية. وgoing to غالباً تعبّر عن نية سابقة.",
    "formula": "Subject + will + base verb; will not / won't + base verb",
    "examples": [
      {
        "en": "I will call you tomorrow.",
        "ar": "سأتصل بك غداً."
      },
      {
        "en": "I think it will rain.",
        "ar": "أعتقد أنها ستمطر."
      }
    ],
    "mistake": {
      "wrong": "She will sends it.",
      "right": "She will send it.",
      "ar": "لا نضيف s بعد will.",
      "en": "Use the base form after will."
    },
    "questions": [
      {
        "prompt": "I will ___ you later.",
        "options": [
          "called",
          "call",
          "calls"
        ],
        "answer": 1
      },
      {
        "prompt": "He ___ attend tomorrow. (negative)",
        "options": [
          "don't",
          "isn't",
          "won't"
        ],
        "answer": 2
      },
      {
        "prompt": "I think the test ___ pass.",
        "options": [
          "will",
          "was",
          "does"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "comparatives",
    "level": "A2",
    "en": "Comparatives and superlatives",
    "ar": "المقارنة والتفضيل",
    "explainEn": "Use -er/-est for many short adjectives, more/most for many longer ones, and irregular forms such as better/best. Use than for comparison.",
    "explainAr": "نستخدم er/est مع كثير من الصفات القصيرة وmore/most مع الطويلة، وتصريفات خاصة مثل better/best. ونستخدم than للمقارنة.",
    "formula": "adjective-er + than; more + adjective + than; the + superlative",
    "examples": [
      {
        "en": "This laptop is faster than mine.",
        "ar": "هذا الحاسوب أسرع من حاسوبي."
      },
      {
        "en": "It is the most expensive option.",
        "ar": "إنه الخيار الأغلى."
      }
    ],
    "mistake": {
      "wrong": "This is more faster.",
      "right": "This is faster.",
      "ar": "لا نجمع more مع er.",
      "en": "Do not combine more with -er."
    },
    "questions": [
      {
        "prompt": "This room is ___ than that one.",
        "options": [
          "larger",
          "largest",
          "more large"
        ],
        "answer": 0
      },
      {
        "prompt": "It is the ___ solution. (good)",
        "options": [
          "better",
          "best",
          "gooder"
        ],
        "answer": 1
      },
      {
        "prompt": "This method is ___ reliable than the old one.",
        "options": [
          "most",
          "reliablest",
          "more"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "present-perfect",
    "level": "B1",
    "en": "Present Perfect",
    "ar": "المضارع التام",
    "explainEn": "Use have/has + past participle for experiences, recent results, or situations continuing to now. Use the past simple with a finished past time such as yesterday.",
    "explainAr": "نستخدم have/has مع التصريف الثالث للتجارب والنتائج الحديثة والحالات الممتدة حتى الآن. ونستخدم الماضي البسيط مع وقت ماضٍ منتهٍ مثل yesterday.",
    "formula": "Subject + have/has + past participle",
    "examples": [
      {
        "en": "I have finished the report.",
        "ar": "أنهيت التقرير."
      },
      {
        "en": "She has worked here since 2020.",
        "ar": "تعمل هنا منذ عام 2020."
      }
    ],
    "mistake": {
      "wrong": "I have sent it yesterday.",
      "right": "I sent it yesterday.",
      "ar": "yesterday وقت ماضٍ منتهٍ.",
      "en": "Use past simple with yesterday."
    },
    "questions": [
      {
        "prompt": "She has ___ the file.",
        "options": [
          "send",
          "sent",
          "sending"
        ],
        "answer": 1
      },
      {
        "prompt": "We have lived here ___ 2020.",
        "options": [
          "for",
          "during",
          "since"
        ],
        "answer": 2
      },
      {
        "prompt": "I ___ him yesterday.",
        "options": [
          "saw",
          "have seen",
          "see"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "modal-verbs",
    "level": "B1",
    "en": "Modal verbs",
    "ar": "الأفعال الناقصة",
    "explainEn": "Use can for ability, may/might for possibility, must for strong obligation, and should for advice. A modal is followed by the base verb.",
    "explainAr": "نستخدم can للقدرة وmay/might للاحتمال وmust للإلزام القوي وshould للنصيحة. يأتي الفعل الأساسي بعد الفعل الناقص.",
    "formula": "Subject + modal + base verb",
    "examples": [
      {
        "en": "You should check the logs.",
        "ar": "ينبغي أن تفحص السجلات."
      },
      {
        "en": "It might be a network issue.",
        "ar": "قد تكون مشكلة في الشبكة."
      }
    ],
    "mistake": {
      "wrong": "He can to help.",
      "right": "He can help.",
      "ar": "لا نضيف to بعد can.",
      "en": "Do not put to after can."
    },
    "questions": [
      {
        "prompt": "You ___ wear a badge; it is mandatory.",
        "options": [
          "must",
          "might",
          "could"
        ],
        "answer": 0
      },
      {
        "prompt": "She can ___ English.",
        "options": [
          "speaks",
          "speak",
          "to speak"
        ],
        "answer": 1
      },
      {
        "prompt": "You look tired. You ___ rest.",
        "options": [
          "are",
          "did",
          "should"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "conditionals",
    "level": "B1",
    "en": "First and second conditionals",
    "ar": "الشرط الأول والثاني",
    "explainEn": "Use the first conditional for a real possible future and the second for an imagined or unlikely situation. Do not usually put will/would in the if-clause.",
    "explainAr": "نستخدم الشرط الأول لاحتمال مستقبلي واقعي، والثاني لحالة افتراضية أو غير مرجحة. عادة لا نضع will/would في جملة if.",
    "formula": "If + present simple, will + base verb; If + past simple, would + base verb",
    "examples": [
      {
        "en": "If it rains, we will stay home.",
        "ar": "إذا هطلت الأمطار فسنبقى في المنزل."
      },
      {
        "en": "If I had more time, I would study more.",
        "ar": "لو كان لدي وقت أكثر لدرست أكثر."
      }
    ],
    "mistake": {
      "wrong": "If it will rain, we will stay home.",
      "right": "If it rains, we will stay home.",
      "ar": "في الشرط الأول يأتي المضارع بعد if.",
      "en": "Use present simple in the first conditional if-clause."
    },
    "questions": [
      {
        "prompt": "If he calls, I ___ answer.",
        "options": [
          "would",
          "will",
          "had"
        ],
        "answer": 1
      },
      {
        "prompt": "If I ___ rich, I would travel more.",
        "options": [
          "am",
          "will be",
          "were"
        ],
        "answer": 2
      },
      {
        "prompt": "If you study, you ___ improve.",
        "options": [
          "will",
          "would have",
          "had"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "passive",
    "level": "B1",
    "en": "Passive voice",
    "ar": "المبني للمجهول",
    "explainEn": "Use the passive when the receiver of the action is the focus. Form it with be in the appropriate tense and the past participle; the agent is optional.",
    "explainAr": "نستخدم المبني للمجهول عندما نركز على المتلقي للفعل. نصرّف be بحسب الزمن ثم نضيف التصريف الثالث، ويمكن ذكر الفاعل باستخدام by.",
    "formula": "Subject + be + past participle (+ by agent)",
    "examples": [
      {
        "en": "The file was deleted yesterday.",
        "ar": "حُذف الملف أمس."
      },
      {
        "en": "The tickets are checked at the entrance.",
        "ar": "تُفحص التذاكر عند المدخل."
      }
    ],
    "mistake": {
      "wrong": "The system was install.",
      "right": "The system was installed.",
      "ar": "نستخدم التصريف الثالث بعد be.",
      "en": "Use the past participle after be."
    },
    "questions": [
      {
        "prompt": "The door was ___ yesterday.",
        "options": [
          "repaired",
          "repair",
          "repairing"
        ],
        "answer": 0
      },
      {
        "prompt": "English ___ spoken in many countries.",
        "options": [
          "are",
          "is",
          "does"
        ],
        "answer": 1
      },
      {
        "prompt": "The files were ___ by the team.",
        "options": [
          "send",
          "sending",
          "sent"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "past-perfect",
    "level": "B2",
    "en": "Past Perfect",
    "ar": "الماضي التام",
    "explainEn": "Use had + past participle to show that an action occurred before another past event. When the sequence is already clear, past simple can also be natural.",
    "explainAr": "نستخدم had مع التصريف الثالث لإظهار أن فعلاً سبق حدثاً آخر في الماضي. قد يكفي الماضي البسيط إذا كان التسلسل واضحاً.",
    "formula": "Subject + had + past participle",
    "examples": [
      {
        "en": "The train had left before we arrived.",
        "ar": "كان القطار قد غادر قبل وصولنا."
      },
      {
        "en": "I had saved the file before the crash.",
        "ar": "كنت قد حفظت الملف قبل التعطل."
      }
    ],
    "mistake": {
      "wrong": "She had went home.",
      "right": "She had gone home.",
      "ar": "gone هو التصريف الثالث لـ go.",
      "en": "Gone is the past participle of go."
    },
    "questions": [
      {
        "prompt": "By the time we arrived, the meeting had ___.",
        "options": [
          "start",
          "started",
          "starting"
        ],
        "answer": 1
      },
      {
        "prompt": "He had ___ the email before lunch.",
        "options": [
          "send",
          "sending",
          "sent"
        ],
        "answer": 2
      },
      {
        "prompt": "Before the crash, she ___ saved the file.",
        "options": [
          "had",
          "will have",
          "has"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "reported-speech",
    "level": "B2",
    "en": "Reported speech",
    "ar": "الكلام المنقول",
    "explainEn": "When reporting a statement after a past reporting verb, backshift is common: present becomes past, will becomes would. Pronouns and time references may change; backshift is not always required for continuing truths.",
    "explainAr": "عند نقل كلام بعد فعل إبلاغ ماضٍ، غالباً نرجع الزمن: المضارع إلى الماضي وwill إلى would. قد تتغير الضمائر وظروف الوقت، ولا يلزم الرجوع دائماً للحقائق المستمرة.",
    "formula": "Subject + said (that) + clause; asked + if/whether + clause",
    "examples": [
      {
        "en": "He said that he was busy.",
        "ar": "قال إنه كان مشغولاً."
      },
      {
        "en": "She asked if I needed help.",
        "ar": "سألتني إن كنت أحتاج إلى مساعدة."
      }
    ],
    "mistake": {
      "wrong": "He asked where was I.",
      "right": "He asked where I was.",
      "ar": "السؤال المنقول يتبع ترتيب الجملة الخبرية.",
      "en": "Use statement word order in indirect questions."
    },
    "questions": [
      {
        "prompt": "He said, 'I am tired.' He said he ___ tired.",
        "options": [
          "is being",
          "was",
          "will"
        ],
        "answer": 1
      },
      {
        "prompt": "She asked where I ___.",
        "options": [
          "was",
          "am I",
          "was I"
        ],
        "answer": 0
      },
      {
        "prompt": "He said he ___ call later. (will, backshifted)",
        "options": [
          "calls",
          "will have",
          "would"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "relative-clauses",
    "level": "B2",
    "en": "Relative clauses",
    "ar": "الجمل الموصولة",
    "explainEn": "Use who for people, which for things and that in many defining clauses. Non-defining clauses add extra information, use commas, and cannot use that as the relative pronoun.",
    "explainAr": "نستخدم who للأشخاص وwhich للأشياء وthat في كثير من الجمل المحددة. الجملة غير المحددة تضيف معلومة وتفصل بفواصل ولا تستخدم that ضميراً موصولاً.",
    "formula": "noun + who/which/that + relative clause",
    "examples": [
      {
        "en": "The person who called is my manager.",
        "ar": "الشخص الذي اتصل هو مديري."
      },
      {
        "en": "My laptop, which is new, works well.",
        "ar": "حاسـوبي، الذي هو جديد، يعمل جيداً."
      }
    ],
    "mistake": {
      "wrong": "My brother, that lives abroad, is visiting.",
      "right": "My brother, who lives abroad, is visiting.",
      "ar": "لا نستخدم that في الجملة غير المحددة.",
      "en": "Do not use that in non-defining clauses."
    },
    "questions": [
      {
        "prompt": "The engineer ___ helped us is here.",
        "options": [
          "where",
          "who",
          "when"
        ],
        "answer": 1
      },
      {
        "prompt": "My laptop, ___ is new, is fast.",
        "options": [
          "that",
          "who",
          "which"
        ],
        "answer": 2
      },
      {
        "prompt": "This is the office ___ we work.",
        "options": [
          "where",
          "who",
          "whose"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "mixed-conditionals",
    "level": "B2",
    "en": "Mixed conditionals",
    "ar": "الجمل الشرطية المختلطة",
    "explainEn": "A past condition can have a present result. Use if + past perfect and would + base verb for this common mixed conditional. A present condition may also explain a past result.",
    "explainAr": "قد يؤدي شرط ماضٍ افتراضي إلى نتيجة حاضرة. نستخدم if مع الماضي التام ثم would مع الفعل الأساسي. وقد يفسر شرط حالي نتيجة ماضية أيضاً.",
    "formula": "If + had + past participle, would + base verb (now)",
    "examples": [
      {
        "en": "If I had studied more, I would be confident now.",
        "ar": "لو كنت قد درست أكثر لكنت واثقاً الآن."
      },
      {
        "en": "If we had left earlier, we would be there now.",
        "ar": "لو غادرنا أبكر لكنا هناك الآن."
      }
    ],
    "mistake": {
      "wrong": "If I had studied, I will be ready now.",
      "right": "If I had studied, I would be ready now.",
      "ar": "النتيجة الحالية الافتراضية تستخدم would.",
      "en": "Use would for the imagined present result."
    },
    "questions": [
      {
        "prompt": "If she had accepted the job, she ___ be here now.",
        "options": [
          "would",
          "will",
          "had"
        ],
        "answer": 0
      },
      {
        "prompt": "If I ___ the map, I would know the route now.",
        "options": [
          "read tomorrow",
          "had read",
          "will read"
        ],
        "answer": 1
      },
      {
        "prompt": "If he were more careful, he ___ have lost the keys yesterday.",
        "options": [
          "won't",
          "doesn't",
          "wouldn't"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "inversion",
    "level": "C1",
    "en": "Inversion after negative adverbials",
    "ar": "القلب بعد الظروف النافية",
    "explainEn": "Fronted negative or restrictive adverbials often trigger auxiliary-subject inversion in formal English. If no auxiliary exists, use do/does/did.",
    "explainAr": "عند تقديم ظروف النفي أو التقييد في الإنجليزية الرسمية غالباً نعكس ترتيب الفعل المساعد والفاعل. وإذا لم يوجد مساعد نستخدم do/does/did.",
    "formula": "Never/Rarely/Only then + auxiliary + subject + verb",
    "examples": [
      {
        "en": "Never have I seen such a failure.",
        "ar": "لم أرَ قط عطلاً كهذا."
      },
      {
        "en": "Only then did we understand the issue.",
        "ar": "عندها فقط فهمنا المشكلة."
      }
    ],
    "mistake": {
      "wrong": "Rarely he makes mistakes.",
      "right": "Rarely does he make mistakes.",
      "ar": "نقدّم does على الفاعل بعد Rarely.",
      "en": "Invert the auxiliary after fronted Rarely."
    },
    "questions": [
      {
        "prompt": "Never ___ I heard that explanation before.",
        "options": [
          "have",
          "did had",
          "am"
        ],
        "answer": 0
      },
      {
        "prompt": "Only then ___ she realize the error.",
        "options": [
          "does was",
          "did",
          "had did"
        ],
        "answer": 1
      },
      {
        "prompt": "Rarely ___ they miss a deadline.",
        "options": [
          "are",
          "did have",
          "do"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "cleft",
    "level": "C1",
    "en": "Cleft sentences",
    "ar": "الجمل الانشطارية للتوكيد",
    "explainEn": "Cleft sentences emphasize a particular part of information. It-clefts use It is/was ... that/who; what-clefts can emphasize the thing or action needed.",
    "explainAr": "تُستخدم الجمل الانشطارية لتوكيد جزء معين من المعلومة. نستخدم It is/was ... that/who، أو What ... is لتوكيد المطلوب.",
    "formula": "It was + focus + that/who + clause; What + clause + is + focus",
    "examples": [
      {
        "en": "It was the firewall that blocked access.",
        "ar": "كان جدار الحماية تحديداً هو الذي منع الوصول."
      },
      {
        "en": "What we need is a backup.",
        "ar": "ما نحتاجه هو نسخة احتياطية."
      }
    ],
    "mistake": {
      "wrong": "It was the cable who failed.",
      "right": "It was the cable that failed.",
      "ar": "نستخدم that لغير العاقل هنا.",
      "en": "Use that for a thing in this cleft."
    },
    "questions": [
      {
        "prompt": "It was Ali ___ found the error.",
        "options": [
          "where",
          "who",
          "when"
        ],
        "answer": 1
      },
      {
        "prompt": "What we need ___ more time.",
        "options": [
          "are",
          "do",
          "is"
        ],
        "answer": 2
      },
      {
        "prompt": "It was yesterday ___ the system failed.",
        "options": [
          "that",
          "who",
          "where"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "advanced-modals",
    "level": "C1",
    "en": "Advanced modals of deduction",
    "ar": "الأفعال الناقصة المتقدمة للاستنتاج",
    "explainEn": "Use must have + past participle for a strong deduction about the past, might have for possibility and can't have for a strong negative deduction. Should have often expresses a missed advisable action.",
    "explainAr": "نستخدم must have مع التصريف الثالث لاستنتاج قوي عن الماضي، وmight have للاحتمال، وcan't have لاستبعاد قوي. وغالباً تعبر should have عن إجراء كان يُستحسن فعله.",
    "formula": "modal + have + past participle",
    "examples": [
      {
        "en": "The cable must have come loose.",
        "ar": "لا بد أن الكابل قد أصبح مرتخياً."
      },
      {
        "en": "We should have checked the logs first.",
        "ar": "كان ينبغي أن نفحص السجلات أولاً."
      }
    ],
    "mistake": {
      "wrong": "He might has missed the email.",
      "right": "He might have missed the email.",
      "ar": "بعد الفعل الناقص نستخدم have دون تصريف.",
      "en": "Use have, not has, after the modal."
    },
    "questions": [
      {
        "prompt": "She ___ have forgotten; it is possible.",
        "options": [
          "must not",
          "might",
          "can't"
        ],
        "answer": 1
      },
      {
        "prompt": "The logs prove he was elsewhere. He ___ have done it.",
        "options": [
          "should",
          "might",
          "can't"
        ],
        "answer": 2
      },
      {
        "prompt": "We missed the warning. We ___ have checked earlier.",
        "options": [
          "should",
          "can",
          "will"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "participle",
    "level": "C1",
    "en": "Participle clauses",
    "ar": "جمل اسم الفاعل والمفعول",
    "explainEn": "Participle clauses can make writing more concise. Use -ing for active simultaneous actions, past participles for passive meaning, and having + past participle for an earlier action. The implied subject normally matches the main clause subject.",
    "explainAr": "تختصر جمل التصريف الكتابة: ing للفعل النشط المتزامن، والتصريف الثالث للمعنى المبني للمجهول، وhaving مع التصريف الثالث لفعل سابق. ويطابق الفاعل الضمني عادة فاعل الجملة الرئيسية.",
    "formula": "Verb-ing, subject + verb; Having + past participle, subject + verb",
    "examples": [
      {
        "en": "Having checked the logs, we restarted the device.",
        "ar": "بعد فحص السجلات أعدنا تشغيل الجهاز."
      },
      {
        "en": "Designed for mobile use, the app works offline.",
        "ar": "صُمم التطبيق للاستخدام على الجوال ويعمل دون اتصال."
      }
    ],
    "mistake": {
      "wrong": "Having finished the report, the computer was shut down.",
      "right": "Having finished the report, I shut down the computer.",
      "ar": "يجب أن يكون فاعل الجملة الرئيسية هو من أنهى التقرير.",
      "en": "The main-clause subject must be the person who finished the report."
    },
    "questions": [
      {
        "prompt": "Having ___ the task, we left.",
        "options": [
          "complete",
          "completed",
          "completing"
        ],
        "answer": 1
      },
      {
        "prompt": "___ by experts, the system is reliable.",
        "options": [
          "Designing",
          "Design",
          "Designed"
        ],
        "answer": 2
      },
      {
        "prompt": "___ the street, I saw a friend.",
        "options": [
          "Crossing",
          "Crossed by",
          "Having cross"
        ],
        "answer": 0
      }
    ]
  }
];
export type GrammarBank=1|2;
const grammarV1ById=new Map([...grammarTopicsV1,...generalGrammarTopics].map(t=>[t.id,t]));
export const grammarTopics:GrammarTopic[]=[...grammarTopicsV1.map(t=>({...t,questions:[...t.questions,...grammarExtraQuestions[t.id]]})),...generalGrammarTopics];
export const grammarById=new Map(grammarTopics.map(t=>[t.id,t]));
export function grammarQuestions(id:string,bank:GrammarBank=2){return (bank===1?grammarV1ById:grammarById).get(id)?.questions??[];}
