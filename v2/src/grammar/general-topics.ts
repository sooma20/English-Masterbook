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
  },
  {
    "id": "general-demonstratives",
    "level": "A1",
    "en": "This, that, these and those",
    "ar": "أسماء الإشارة",
    "explainEn": "Use this and that with singular nouns, and these and those with plural nouns. This and these normally point to things near the speaker; that and those normally point to things farther away.",
    "explainAr": "نستخدم this وthat مع المفرد، وthese وthose مع الجمع. تشير this وthese عادة إلى القريب من المتكلم، وthat وthose إلى الأبعد.",
    "formula": "this/that + singular; these/those + plural",
    "examples": [
      {
        "en": "This cup is in my hand.",
        "ar": "هذا الكوب في يدي."
      },
      {
        "en": "Those houses across the river are old.",
        "ar": "تلك المنازل على الجانب الآخر من النهر قديمة."
      }
    ],
    "mistake": {
      "wrong": "These book is new.",
      "right": "This book is new.",
      "en": "Use this with a singular noun.",
      "ar": "نستخدم this مع الاسم المفرد."
    },
    "questions": [
      {
        "prompt": "___ book here in my hand is mine.",
        "options": [
          "This",
          "These",
          "Those"
        ],
        "answer": 0
      },
      {
        "prompt": "___ shoes here beside me are new.",
        "options": [
          "This",
          "These",
          "That"
        ],
        "answer": 1
      },
      {
        "prompt": "___ house over there is our school.",
        "options": [
          "Those",
          "These",
          "That"
        ],
        "answer": 2
      },
      {
        "prompt": "___ trees on the distant hill are tall.",
        "options": [
          "Those",
          "That",
          "This"
        ],
        "answer": 0
      },
      {
        "prompt": "Is ___ pen here on my desk yours?",
        "options": [
          "these",
          "this",
          "those"
        ],
        "answer": 1
      },
      {
        "prompt": "Are ___ flowers here in my basket fresh?",
        "options": [
          "this",
          "that",
          "these"
        ],
        "answer": 2
      },
      {
        "prompt": "Look at ___ bird far away in the sky.",
        "options": [
          "that",
          "those",
          "these"
        ],
        "answer": 0
      },
      {
        "prompt": "Who owns ___ bicycles over there across the street?",
        "options": [
          "that",
          "those",
          "this"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "general-indefinite-compounds",
    "level": "A2",
    "en": "Someone, anyone, no one and everyone",
    "ar": "الضمائر غير المحددة",
    "explainEn": "Compounds ending in -one refer to people. Someone usually refers to an unspecified person, anyone is common in questions and negatives, no one means nobody, and everyone means all people in the group. These pronouns take singular verb agreement. Anyone can also mean any person in affirmative sentences.",
    "explainAr": "تشير المركبات المنتهية بـ one إلى الأشخاص. تشير someone عادة إلى شخص غير محدد، وتشيع anyone في الأسئلة والنفي، وتعني no one لا أحد، وeveryone جميع أفراد المجموعة. تعامل هذه الضمائر نحوياً معاملة المفرد. وقد تعني anyone أي شخص في الجمل المثبتة أيضاً.",
    "formula": "someone/anyone/no one/everyone + singular verb",
    "examples": [
      {
        "en": "Someone is waiting outside.",
        "ar": "هناك شخص ينتظر في الخارج."
      },
      {
        "en": "We did not see anyone.",
        "ar": "لم نرَ أحداً."
      }
    ],
    "mistake": {
      "wrong": "Everyone are ready.",
      "right": "Everyone is ready.",
      "en": "Use singular agreement with everyone.",
      "ar": "نستخدم الفعل المفرد مع everyone."
    },
    "questions": [
      {
        "prompt": "Everyone in the group ___ a ticket.",
        "options": [
          "has",
          "have",
          "having"
        ],
        "answer": 0
      },
      {
        "prompt": "I did not speak to ___ at the empty station.",
        "options": [
          "everyone are",
          "anyone",
          "no one is"
        ],
        "answer": 1
      },
      {
        "prompt": "___ knows the answer; we all need help.",
        "options": [
          "Everyone",
          "Someone",
          "No one"
        ],
        "answer": 2
      },
      {
        "prompt": "There is ___ at the door, but I don't know who it is.",
        "options": [
          "someone",
          "everyone are",
          "anyone are"
        ],
        "answer": 0
      },
      {
        "prompt": "No one ___ absent today.",
        "options": [
          "are",
          "is",
          "be"
        ],
        "answer": 1
      },
      {
        "prompt": "Everyone ___ invited to the celebration.",
        "options": [
          "were",
          "be",
          "was"
        ],
        "answer": 2
      },
      {
        "prompt": "Someone ___ left a bag on the seat.",
        "options": [
          "has",
          "have",
          "having"
        ],
        "answer": 0
      },
      {
        "prompt": "Did you see ___ in the empty garden?",
        "options": [
          "someone are",
          "anyone",
          "no one is"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "general-reflexives",
    "level": "B1",
    "en": "Reflexive pronouns and emphasis",
    "ar": "الضمائر الانعكاسية والتوكيد",
    "explainEn": "Use a reflexive pronoun when a verb's object refers back to its subject. Reflexive forms can also emphasize who performed an action. Do not use them instead of ordinary subject pronouns.",
    "explainAr": "نستخدم الضمير الانعكاسي عندما يعود مفعول الفعل إلى فاعله نفسه. ويمكن استخدامه أيضاً لتوكيد من قام بالفعل. ولا يحل محل ضمير الفاعل العادي.",
    "formula": "subject + verb + myself/yourself/himself/herself/itself/ourselves/yourselves/themselves",
    "examples": [
      {
        "en": "She taught herself to play the guitar.",
        "ar": "علّمت نفسها العزف على الغيتار."
      },
      {
        "en": "We painted the room ourselves.",
        "ar": "طلينا الغرفة بأنفسنا."
      }
    ],
    "mistake": {
      "wrong": "Myself wrote the letter.",
      "right": "I wrote the letter.",
      "en": "Use I as the subject; myself can add emphasis after it.",
      "ar": "نستخدم I فاعلاً، ويمكن إضافة myself للتوكيد بعده."
    },
    "questions": [
      {
        "prompt": "I made this cake by ___.",
        "options": [
          "myself",
          "me self",
          "himself"
        ],
        "answer": 0
      },
      {
        "prompt": "The children dressed ___ without help.",
        "options": [
          "ourselves",
          "themselves",
          "itself"
        ],
        "answer": 1
      },
      {
        "prompt": "Nora blamed ___ for the mistake she had made.",
        "options": [
          "himself",
          "yourself",
          "herself"
        ],
        "answer": 2
      },
      {
        "prompt": "We introduced ___ to the new neighbours.",
        "options": [
          "ourselves",
          "themselves",
          "myself"
        ],
        "answer": 0
      },
      {
        "prompt": "Please help ___ to some fruit, Omar.",
        "options": [
          "herself",
          "yourself",
          "yourselves"
        ],
        "answer": 1
      },
      {
        "prompt": "The machine switches ___ off automatically.",
        "options": [
          "himself",
          "themselves",
          "itself"
        ],
        "answer": 2
      },
      {
        "prompt": "You two can decide for ___.",
        "options": [
          "yourselves",
          "yourself",
          "ourselves"
        ],
        "answer": 0
      },
      {
        "prompt": "___ repaired the bicycle myself.",
        "options": [
          "Me",
          "I",
          "Myself"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "general-causative",
    "level": "B2",
    "en": "Causative have and get",
    "ar": "التعبير عن التسبب في تنفيذ عمل",
    "explainEn": "Have or get + object + past participle describes arranging for something to be done, often by someone else. Have + person + base verb and get + person + to-infinitive describe arranging for or persuading someone to act.",
    "explainAr": "تصف have أو get متبوعة بالمفعول والتصريف الثالث ترتيب تنفيذ عمل، غالباً بواسطة شخص آخر. ونستخدم have مع الشخص والفعل الأساسي، وget مع الشخص وto والمصدر، لترتيب قيام شخص بعمل أو إقناعه به.",
    "formula": "have/get + object + past participle; have + person + base verb; get + person + to-infinitive",
    "examples": [
      {
        "en": "I had my bicycle repaired yesterday.",
        "ar": "رتبت لإصلاح دراجتي أمس."
      },
      {
        "en": "She got her brother to carry the boxes.",
        "ar": "أقنعت أخاها بحمل الصناديق."
      }
    ],
    "mistake": {
      "wrong": "I had my hair cutted.",
      "right": "I had my hair cut.",
      "en": "Use the past participle cut.",
      "ar": "نستخدم التصريف الثالث cut."
    },
    "questions": [
      {
        "prompt": "We had the windows ___ last week.",
        "options": [
          "cleaned",
          "clean",
          "to clean"
        ],
        "answer": 0
      },
      {
        "prompt": "She got her friend ___ her with the move.",
        "options": [
          "help",
          "to help",
          "helped"
        ],
        "answer": 1
      },
      {
        "prompt": "I will have the tailor ___ my trousers.",
        "options": [
          "to shorten",
          "shortening",
          "shorten"
        ],
        "answer": 2
      },
      {
        "prompt": "He got his watch ___ at a local shop.",
        "options": [
          "repaired",
          "repair",
          "to repair"
        ],
        "answer": 0
      },
      {
        "prompt": "They had the invitations ___ by a printer.",
        "options": [
          "print",
          "printed",
          "to print"
        ],
        "answer": 1
      },
      {
        "prompt": "Can you get someone ___ the heavy table?",
        "options": [
          "move",
          "moved",
          "to move"
        ],
        "answer": 2
      },
      {
        "prompt": "We had a guide ___ us around the museum.",
        "options": [
          "show",
          "to show",
          "showed"
        ],
        "answer": 0
      },
      {
        "prompt": "She is getting her portrait ___ by an artist.",
        "options": [
          "paint",
          "painted",
          "to paint"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "general-mandative-subjunctive",
    "level": "C1",
    "en": "Mandative subjunctive",
    "ar": "صيغة الطلب والتوصية الرسمية",
    "explainEn": "In formal mandative that-clauses after demands, recommendations or requirements, the base form of the verb may be used for every subject. Be remains be, and negation uses not + base verb. British English also often uses should + base verb. This construction expresses a desired action, not a report of fact.",
    "explainAr": "في جمل that الرسمية التي تعبّر عن طلب أو توصية أو اشتراط، يمكن استخدام الفعل الأساسي مع جميع الفواعل. يبقى be كما هو، ويكون النفي بـ not ثم الفعل الأساسي. ويشيع أيضاً should مع المصدر في الإنجليزية البريطانية. تعبّر الصيغة عن إجراء مطلوب لا عن تقرير حقيقة.",
    "formula": "recommend/require/insist + that + subject + base verb",
    "examples": [
      {
        "en": "The panel recommended that the proposal be revised.",
        "ar": "أوصت اللجنة بمراجعة المقترح."
      },
      {
        "en": "It is essential that each applicant submit the form on time.",
        "ar": "من الضروري أن يقدّم كل متقدم النموذج في موعده."
      }
    ],
    "mistake": {
      "wrong": "In the mandative subjunctive: They insisted that he attends.",
      "right": "In the mandative subjunctive: They insisted that he attend.",
      "en": "Use the base verb in this formal construction.",
      "ar": "نستخدم الفعل الأساسي في هذه الصيغة الرسمية."
    },
    "questions": [
      {
        "prompt": "Use the mandative subjunctive: The board recommended that she ___ the report.",
        "options": [
          "revise",
          "revising",
          "to revise"
        ],
        "answer": 0
      },
      {
        "prompt": "Use the mandative subjunctive: It is vital that every participant ___ informed.",
        "options": [
          "being",
          "be",
          "to be"
        ],
        "answer": 1
      },
      {
        "prompt": "Use the mandative subjunctive: They requested that the documents ___ confidential.",
        "options": [
          "remaining",
          "to remain",
          "remain"
        ],
        "answer": 2
      },
      {
        "prompt": "Use the mandative subjunctive: The judge ordered that the witness ___ present.",
        "options": [
          "be",
          "being",
          "to be"
        ],
        "answer": 0
      },
      {
        "prompt": "Use the mandative subjunctive: The committee proposed that the fee ___ reduced.",
        "options": [
          "being",
          "be",
          "to be"
        ],
        "answer": 1
      },
      {
        "prompt": "Use the mandative subjunctive: I suggest that he not ___ the decision.",
        "options": [
          "delays",
          "delaying",
          "delay"
        ],
        "answer": 2
      },
      {
        "prompt": "Use the mandative subjunctive: It is essential that each member ___ a vote.",
        "options": [
          "cast",
          "casting",
          "to cast"
        ],
        "answer": 0
      },
      {
        "prompt": "Use the mandative subjunctive: The rules require that the information ___ accurate.",
        "options": [
          "being",
          "be",
          "to be"
        ],
        "answer": 1
      }
    ]
  }
];
