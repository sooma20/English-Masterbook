import type {Conversation} from './content.ts';
// Additive dialogue IDs, with contextual alternatives frozen in both editions.
export const generalConversations:Conversation[]=[
  {
    "id": "general-grocery",
    "level": "A1",
    "category": "daily",
    "en": "Buying groceries",
    "ar": "شراء البقالة",
    "speakers": [
      {
        "en": "Customer",
        "ar": "الزبون"
      },
      {
        "en": "Shop assistant",
        "ar": "موظف المتجر"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Good morning. Where is the bread?",
        "ar": "صباح الخير. أين الخبز؟",
        "options": [
          "Good morning. Where is the bread?",
          "Good morning. Where are the eggs?",
          "Good morning. Where is the milk?"
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "It is next to the cheese.",
        "ar": "إنه بجانب الجبن.",
        "options": [
          "It is near the entrance.",
          "It is next to the cheese.",
          "It is beside the fruit."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "Thank you. I also need two apples.",
        "ar": "شكراً. أحتاج أيضاً إلى تفاحتين.",
        "options": [
          "Thank you. I also need three pears.",
          "Thank you. I also need some oranges.",
          "Thank you. I also need two apples."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "The apples are on the left.",
        "ar": "التفاح على اليسار.",
        "options": [
          "The apples are on the left.",
          "The apples are on the right.",
          "The apples are at the back."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "How much are these apples?",
        "ar": "كم سعر هذا التفاح؟",
        "options": [
          "How much is this bread?",
          "How much are these apples?",
          "How much is the cheese?"
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "They are five riyals.",
        "ar": "سعره خمسة ريالات.",
        "options": [
          "They are seven riyals.",
          "They are nine riyals.",
          "They are five riyals."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "bread",
        "ar": "خبز"
      },
      {
        "en": "next to",
        "ar": "بجانب"
      },
      {
        "en": "on the left",
        "ar": "على اليسار"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "Where is the bread?",
        "options": [
          "Next to the cheese",
          "Near the door",
          "On the right"
        ],
        "answer": 0,
        "explanation": {
          "en": "The assistant says it is next to the cheese.",
          "ar": "يقول الموظف إنه بجانب الجبن."
        }
      },
      {
        "kind": "blank",
        "prompt": "The apples are on the ___.",
        "options": [
          "left",
          "ceiling",
          "morning"
        ],
        "answer": 0,
        "explanation": {
          "en": "The apples are on the left.",
          "ar": "التفاح على اليسار."
        }
      }
    ]
  },
  {
    "id": "general-directions",
    "level": "A2",
    "category": "daily",
    "en": "Asking for directions",
    "ar": "السؤال عن الاتجاهات",
    "speakers": [
      {
        "en": "Visitor",
        "ar": "زائر"
      },
      {
        "en": "Resident",
        "ar": "أحد السكان"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Excuse me, how do I get to the library?",
        "ar": "عذراً، كيف أصل إلى المكتبة؟",
        "options": [
          "Excuse me, how do I get to the library?",
          "Excuse me, how do I get to the museum?",
          "Excuse me, how do I get to the market?"
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Go straight and turn left at the bank.",
        "ar": "امشِ مباشرة وانعطف يساراً عند البنك.",
        "options": [
          "Go straight and turn right at the bank.",
          "Go straight and turn left at the bank.",
          "Turn left at the pharmacy."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "Is it far from here?",
        "ar": "هل تبعد كثيراً عن هنا؟",
        "options": [
          "Is it open on Monday?",
          "Is it near the park?",
          "Is it far from here?"
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "No, it is about five minutes on foot.",
        "ar": "لا، تبعد نحو خمس دقائق سيراً.",
        "options": [
          "No, it is about five minutes on foot.",
          "No, it is about twenty minutes on foot.",
          "Yes, you need to take a bus."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Is the entrance on the main street?",
        "ar": "هل المدخل على الشارع الرئيسي؟",
        "options": [
          "Is the entrance behind the market?",
          "Is the entrance on the main street?",
          "Is the entrance near the station?"
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "Yes, opposite the bakery.",
        "ar": "نعم، مقابل المخبز.",
        "options": [
          "Yes, opposite the museum.",
          "No, beside the bank.",
          "Yes, opposite the bakery."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "go straight",
        "ar": "امشِ مباشرة"
      },
      {
        "en": "on foot",
        "ar": "سيراً على الأقدام"
      },
      {
        "en": "opposite",
        "ar": "مقابل"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "Where should the visitor turn left?",
        "options": [
          "At the bakery",
          "At the bank",
          "At the station"
        ],
        "answer": 1,
        "explanation": {
          "en": "The resident says to turn left at the bank.",
          "ar": "يقول الساكن أن ينعطف يساراً عند البنك."
        }
      },
      {
        "kind": "blank",
        "prompt": "It is about five minutes on ___.",
        "options": [
          "foot",
          "feet",
          "walking"
        ],
        "answer": 0,
        "explanation": {
          "en": "On foot is the fixed expression.",
          "ar": "on foot تعبير ثابت يعني سيراً على الأقدام."
        }
      }
    ]
  },
  {
    "id": "general-study-group",
    "level": "B1",
    "category": "daily",
    "en": "Organizing a study group",
    "ar": "تنظيم مجموعة دراسية",
    "speakers": [
      {
        "en": "Lina",
        "ar": "لينا"
      },
      {
        "en": "Omar",
        "ar": "عمر"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Would you like to revise together before the exam?",
        "ar": "هل تود المراجعة معاً قبل الاختبار؟",
        "options": [
          "Would you like to revise together before the exam?",
          "Would you like to study alone this evening?",
          "Would you like to meet after the exam?"
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Yes. I find the grammar section difficult.",
        "ar": "نعم، أجد قسم القواعد صعباً.",
        "options": [
          "Yes. I find the vocabulary section difficult.",
          "Yes. I find the grammar section difficult.",
          "No. I have already finished revising."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "We could spend the first hour on grammar.",
        "ar": "يمكننا تخصيص الساعة الأولى للقواعد.",
        "options": [
          "We could spend the first hour on listening.",
          "We could skip grammar entirely.",
          "We could spend the first hour on grammar."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "That sounds useful. Shall we meet at the library?",
        "ar": "يبدو ذلك مفيداً. هل نلتقي في المكتبة؟",
        "options": [
          "That sounds useful. Shall we meet at the library?",
          "That sounds useful. Shall we meet at the cafe?",
          "That sounds useful. Shall we meet at my house?"
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Let's meet there at four on Saturday.",
        "ar": "لنلتقِ هناك في الرابعة يوم السبت.",
        "options": [
          "Let's meet there at five on Sunday.",
          "Let's meet there at four on Saturday.",
          "Let's meet there at noon on Friday."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "Great. I'll bring my notes and some practice questions.",
        "ar": "رائع، سأحضر ملاحظاتي وبعض أسئلة التدريب.",
        "options": [
          "Great. I'll bring only my textbook.",
          "Great. I'll send my notes next week.",
          "Great. I'll bring my notes and some practice questions."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "revise",
        "ar": "يراجع دروسه"
      },
      {
        "en": "section",
        "ar": "قسم"
      },
      {
        "en": "notes",
        "ar": "ملاحظات"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What does Omar find difficult?",
        "options": [
          "Listening",
          "Grammar",
          "Reading"
        ],
        "answer": 1,
        "explanation": {
          "en": "Omar mentions the grammar section.",
          "ar": "يذكر عمر قسم القواعد."
        }
      },
      {
        "kind": "blank",
        "prompt": "We could spend the first hour ___ grammar.",
        "options": [
          "on",
          "at",
          "from"
        ],
        "answer": 0,
        "explanation": {
          "en": "Spend time on a subject.",
          "ar": "نستخدم on مع تخصيص الوقت لموضوع."
        }
      }
    ]
  },
  {
    "id": "general-community",
    "level": "B2",
    "category": "daily",
    "en": "Planning a community event",
    "ar": "التخطيط لفعالية مجتمعية",
    "speakers": [
      {
        "en": "Organizer",
        "ar": "منظم"
      },
      {
        "en": "Volunteer",
        "ar": "متطوع"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "We want the event to appeal to people of all ages.",
        "ar": "نريد أن تجذب الفعالية أشخاصاً من جميع الأعمار.",
        "options": [
          "We want the event to appeal to people of all ages.",
          "We want the event to appeal only to adults.",
          "We want to hold a private event for members."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Then we should provide activities for children as well.",
        "ar": "إذن ينبغي أن نوفر أنشطة للأطفال أيضاً.",
        "options": [
          "Then we should remove all activities for children.",
          "Then we should provide activities for children as well.",
          "Then we should limit attendance to adults."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "Good point. How can we make the venue accessible?",
        "ar": "ملاحظة جيدة. كيف نجعل المكان ميسّر الوصول؟",
        "options": [
          "Good point. How can we increase the ticket price?",
          "Good point. How can we shorten the event?",
          "Good point. How can we make the venue accessible?"
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "We could choose a location near public transport.",
        "ar": "يمكننا اختيار موقع قريب من وسائل النقل العام.",
        "options": [
          "We could choose a location near public transport.",
          "We could choose a location far from the bus routes.",
          "We could choose a location without step-free access."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Let's compare the costs before making a decision.",
        "ar": "لنقارن التكاليف قبل اتخاذ القرار.",
        "options": [
          "Let's book the first venue without comparing costs.",
          "Let's compare the costs before making a decision.",
          "Let's cancel the event before reviewing the options."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "I'll prepare a shortlist and share it by Thursday.",
        "ar": "سأعد قائمة مختصرة وأشاركها بحلول الخميس.",
        "options": [
          "I'll share the shortlist after next month.",
          "I'll prepare a list of speakers instead.",
          "I'll prepare a shortlist and share it by Thursday."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "appeal to",
        "ar": "يجذب"
      },
      {
        "en": "accessible",
        "ar": "ميسّر الوصول"
      },
      {
        "en": "shortlist",
        "ar": "قائمة مختصرة"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "Why does the volunteer suggest a location near public transport?",
        "options": [
          "To make the venue more accessible",
          "To raise the ticket price",
          "To restrict attendance"
        ],
        "answer": 0,
        "explanation": {
          "en": "Public transport improves access to the event.",
          "ar": "تساعد وسائل النقل العام في تيسير الوصول للفعالية."
        }
      },
      {
        "kind": "blank",
        "prompt": "Let's compare the costs before ___ a decision.",
        "options": [
          "making",
          "make",
          "made"
        ],
        "answer": 0,
        "explanation": {
          "en": "Before can be followed by an -ing form.",
          "ar": "يمكن أن تأتي صيغة ing بعد before."
        }
      }
    ]
  },
  {
    "id": "general-evidence",
    "level": "C1",
    "category": "daily",
    "en": "Evaluating a research claim",
    "ar": "تقييم ادعاء بحثي",
    "speakers": [
      {
        "en": "Researcher",
        "ar": "باحث"
      },
      {
        "en": "Reviewer",
        "ar": "مراجع"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "The report suggests a link between flexible hours and job satisfaction.",
        "ar": "يشير التقرير إلى ارتباط بين ساعات العمل المرنة والرضا الوظيفي.",
        "options": [
          "The report suggests a link between flexible hours and job satisfaction.",
          "The report proves that flexible hours cause lower satisfaction.",
          "The report examines only annual salary."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Does the study distinguish correlation from causation?",
        "ar": "هل تميّز الدراسة بين الارتباط والسببية؟",
        "options": [
          "Does the study recommend removing flexible hours?",
          "Does the study distinguish correlation from causation?",
          "Does the study focus on annual salary alone?"
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "Not entirely; the data come from a voluntary survey.",
        "ar": "ليس تماماً؛ تأتي البيانات من استبيان تطوعي.",
        "options": [
          "Entirely; the study was a controlled experiment.",
          "Not entirely; the data come from a compulsory census.",
          "Not entirely; the data come from a voluntary survey."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "In that case, we should acknowledge possible selection bias.",
        "ar": "في هذه الحالة ينبغي الإقرار بتحيز الاختيار المحتمل.",
        "options": [
          "In that case, we should acknowledge possible selection bias.",
          "In that case, we can dismiss every possible bias.",
          "In that case, the findings prove causation."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Agreed. We can describe the association without overstating the conclusion.",
        "ar": "متفقون. يمكننا وصف الارتباط دون المبالغة في الاستنتاج.",
        "options": [
          "Agreed. We can present the association as definitive causal evidence.",
          "Agreed. We can describe the association without overstating the conclusion.",
          "Agreed. We should remove the limitations from the report."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "That would make the interpretation more defensible.",
        "ar": "سيجعل ذلك التفسير أكثر قابلية للدفاع عنه.",
        "options": [
          "That would make the interpretation less credible.",
          "That would remove the need for any further evidence.",
          "That would make the interpretation more defensible."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "correlation",
        "ar": "ارتباط"
      },
      {
        "en": "selection bias",
        "ar": "تحيز الاختيار"
      },
      {
        "en": "overstate",
        "ar": "يبالغ في عرض"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What limitation is identified?",
        "options": [
          "The data come from a voluntary survey",
          "The sample was experimentally randomized",
          "The study measured only salaries"
        ],
        "answer": 0,
        "explanation": {
          "en": "A voluntary survey may introduce selection bias.",
          "ar": "قد يُدخل الاستبيان التطوعي تحيز الاختيار."
        }
      },
      {
        "kind": "blank",
        "prompt": "We should acknowledge possible selection ___.",
        "options": [
          "bias",
          "biased",
          "biasing"
        ],
        "answer": 0,
        "explanation": {
          "en": "Selection bias is the noun phrase.",
          "ar": "selection bias عبارة اسمية تعني تحيز الاختيار."
        }
      }
    ]
  }
];
