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
  },
  {
    "id": "general-clothes-shop",
    "level": "A1",
    "category": "daily",
    "en": "Buying a sweater",
    "ar": "شراء سترة",
    "speakers": [
      {
        "en": "Customer",
        "ar": "زبون"
      },
      {
        "en": "Shop assistant",
        "ar": "موظف المتجر"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Hello. Do you have this sweater in blue?",
        "ar": "مرحباً. هل لديكم هذه السترة باللون الأزرق؟",
        "options": [
          "Hello. Do you have this sweater in blue?",
          "Hello. Do you have this sweater in green?",
          "Hello. Do you have these trousers in blue?"
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Yes. What size do you need?",
        "ar": "نعم. ما المقاس الذي تحتاجه؟",
        "options": [
          "No. We only have green.",
          "Yes. What size do you need?",
          "Yes. Would you like a hat too?"
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "Medium, please. Can I try it on?",
        "ar": "مقاس متوسط، من فضلك. هل يمكنني تجربتها؟",
        "options": [
          "Small, please. Can I pay now?",
          "Large, please. Can I see a coat?",
          "Medium, please. Can I try it on?"
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "Of course. The fitting room is on the right.",
        "ar": "بالتأكيد. غرفة القياس على اليمين.",
        "options": [
          "Of course. The fitting room is on the right.",
          "Of course. The fitting room is on the left.",
          "Sorry. The fitting room is closed."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "It fits well. How much is it?",
        "ar": "مقاسها مناسب. كم سعرها؟",
        "options": [
          "It is too small. Do you have a large one?",
          "It fits well. How much is it?",
          "It is too big. Do you have a smaller one?"
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "It is forty riyals.",
        "ar": "سعرها أربعون ريالاً.",
        "options": [
          "It is fifty riyals.",
          "It is twenty riyals.",
          "It is forty riyals."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "sweater",
        "ar": "سترة صوفية"
      },
      {
        "en": "try on",
        "ar": "يجرّب الملابس"
      },
      {
        "en": "fitting room",
        "ar": "غرفة القياس"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What size does the customer ask for?",
        "options": [
          "Medium",
          "Small",
          "Large"
        ],
        "answer": 0,
        "explanation": {
          "en": "The customer asks for medium.",
          "ar": "يطلب الزبون المقاس المتوسط."
        }
      },
      {
        "kind": "blank",
        "prompt": "Can I try it ___?",
        "options": [
          "at",
          "on",
          "in"
        ],
        "answer": 1,
        "explanation": {
          "en": "Try on means put on clothing to check the fit.",
          "ar": "try on تعني ارتداء الملابس لتجربة مقاسها."
        }
      }
    ]
  },
  {
    "id": "general-library-membership",
    "level": "A2",
    "category": "daily",
    "en": "Joining a library",
    "ar": "الاشتراك في مكتبة",
    "speakers": [
      {
        "en": "Visitor",
        "ar": "زائر"
      },
      {
        "en": "Librarian",
        "ar": "أمين المكتبة"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "I would like to join the library. What do I need?",
        "ar": "أود الاشتراك في المكتبة. ماذا أحتاج؟",
        "options": [
          "I would like to join the library. What do I need?",
          "I would like to renew my library card.",
          "I would like to return these books."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "You need to show your ID and fill in this form.",
        "ar": "عليك إبراز هويتك وتعبئة هذا النموذج.",
        "options": [
          "You need to bring a library card from another town.",
          "You need to show your ID and fill in this form.",
          "You only need to pay a fee online."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "Is there a fee for becoming a member?",
        "ar": "هل توجد رسوم للاشتراك؟",
        "options": [
          "Is there a fee for returning books late?",
          "Is there a fee for printing documents?",
          "Is there a fee for becoming a member?"
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "No, membership is free for local residents.",
        "ar": "لا، العضوية مجانية لسكان المنطقة.",
        "options": [
          "No, membership is free for local residents.",
          "Yes, membership costs twenty riyals.",
          "No, membership is only available to students."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "How long can I keep the books?",
        "ar": "كم مدة استعارة الكتب؟",
        "options": [
          "How many books can I borrow at once?",
          "How long can I keep the books?",
          "Where can I find the history books?"
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "You can borrow them for three weeks.",
        "ar": "يمكنك استعارتها لمدة ثلاثة أسابيع.",
        "options": [
          "You can borrow them for one week.",
          "You can borrow them for two months.",
          "You can borrow them for three weeks."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "fill in",
        "ar": "يعبّئ"
      },
      {
        "en": "membership",
        "ar": "عضوية"
      },
      {
        "en": "borrow",
        "ar": "يستعير"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "How long is the loan period?",
        "options": [
          "One week",
          "Three weeks",
          "Two months"
        ],
        "answer": 1,
        "explanation": {
          "en": "The librarian says books can be borrowed for three weeks.",
          "ar": "يقول أمين المكتبة إن مدة الاستعارة ثلاثة أسابيع."
        }
      },
      {
        "kind": "blank",
        "prompt": "Membership is free ___ local residents.",
        "options": [
          "by",
          "from",
          "for"
        ],
        "answer": 2,
        "explanation": {
          "en": "Free for identifies who does not have to pay.",
          "ar": "free for تحدد الفئة التي لا تدفع رسوماً."
        }
      }
    ]
  },
  {
    "id": "general-neighbour-noise",
    "level": "B1",
    "category": "daily",
    "en": "Discussing noise with a neighbour",
    "ar": "مناقشة الضوضاء مع جار",
    "speakers": [
      {
        "en": "Resident",
        "ar": "ساكن"
      },
      {
        "en": "Neighbour",
        "ar": "جار"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Could we talk about the music last night? I had trouble sleeping.",
        "ar": "هل يمكننا التحدث عن الموسيقى ليلة أمس؟ واجهت صعوبة في النوم.",
        "options": [
          "Could we talk about the music last night? I had trouble sleeping.",
          "Could we talk about the rubbish outside?",
          "Could we talk about the parking space?"
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "I'm sorry. I didn't realise it was that loud.",
        "ar": "أنا آسف. لم أدرك أنها كانت مرتفعة إلى هذه الدرجة.",
        "options": [
          "I'm sorry. I thought the music had stopped by eight.",
          "I'm sorry. I didn't realise it was that loud.",
          "I'm sorry. I was away all evening."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "I understand. Could you turn it down after ten in the evening?",
        "ar": "أتفهم ذلك. هل يمكنك خفض صوتها بعد العاشرة مساءً؟",
        "options": [
          "I understand. Could you turn it down after six?",
          "I understand. Could you move the speakers outside?",
          "I understand. Could you turn it down after ten in the evening?"
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "Absolutely. I'll use headphones if I want to listen later.",
        "ar": "بالتأكيد. سأستخدم سماعات الرأس إذا أردت الاستماع في وقت متأخر.",
        "options": [
          "Absolutely. I'll use headphones if I want to listen later.",
          "Absolutely. I'll move the speakers into the hallway.",
          "Absolutely. I'll only play music before midnight."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Thanks. I appreciate your understanding.",
        "ar": "شكراً. أقدّر تفهمك.",
        "options": [
          "Thanks. I'll ask you to stop playing music completely.",
          "Thanks. I appreciate your understanding.",
          "Thanks. I'll speak to the landlord instead."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "No problem. Please let me know if it happens again.",
        "ar": "لا مشكلة. أخبرني من فضلك إذا حدث ذلك مجدداً.",
        "options": [
          "No problem. Please contact the landlord next time.",
          "No problem. Please leave a note every morning.",
          "No problem. Please let me know if it happens again."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "have trouble",
        "ar": "يواجه صعوبة"
      },
      {
        "en": "turn down",
        "ar": "يخفض الصوت"
      },
      {
        "en": "headphones",
        "ar": "سماعات رأس"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What solution does the neighbour offer?",
        "options": [
          "Moving the speakers outside",
          "Stopping all music permanently",
          "Using headphones late at night"
        ],
        "answer": 2,
        "explanation": {
          "en": "The neighbour offers to use headphones when listening later.",
          "ar": "يعرض الجار استخدام سماعات الرأس عند الاستماع في وقت متأخر."
        }
      },
      {
        "kind": "blank",
        "prompt": "Could you turn it ___ after ten?",
        "options": [
          "down",
          "over",
          "into"
        ],
        "answer": 0,
        "explanation": {
          "en": "Turn down means reduce the volume.",
          "ar": "turn down تعني خفض مستوى الصوت."
        }
      }
    ]
  },
  {
    "id": "general-repair-cafe",
    "level": "B2",
    "category": "daily",
    "en": "Planning a community repair café",
    "ar": "التخطيط لفعالية إصلاح مجتمعية",
    "speakers": [
      {
        "en": "Organiser",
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
        "en": "I'd like to organise a repair café where residents can bring broken household items.",
        "ar": "أود تنظيم فعالية إصلاح مجتمعية يستطيع السكان فيها إحضار الأغراض المنزلية المعطلة.",
        "options": [
          "I'd like to organise a repair café where residents can bring broken household items.",
          "I'd like to organise a market where residents sell new household items.",
          "I'd like to arrange a lecture about buying household appliances."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "That's a promising idea, provided we recruit volunteers with the right skills.",
        "ar": "هذه فكرة واعدة، شريطة استقطاب متطوعين ذوي مهارات مناسبة.",
        "options": [
          "That's a promising idea, provided we charge every visitor a high fee.",
          "That's a promising idea, provided we recruit volunteers with the right skills.",
          "That's a promising idea, provided we exclude all local residents."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "We could start with clothing and bicycles rather than electrical appliances.",
        "ar": "يمكننا البدء بالملابس والدراجات بدلاً من الأجهزة الكهربائية.",
        "options": [
          "We could start with electrical appliances only.",
          "We could start by repairing furniture and cars.",
          "We could start with clothing and bicycles rather than electrical appliances."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "That would limit the risks and make the first session easier to manage.",
        "ar": "سيحد ذلك من المخاطر ويسهّل إدارة الجلسة الأولى.",
        "options": [
          "That would limit the risks and make the first session easier to manage.",
          "That would increase the number of specialist tools required.",
          "That would make the first session impossible to manage."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Let's ask visitors to book a time slot so we don't get overwhelmed.",
        "ar": "لنطلب من الزوار حجز فترة زمنية حتى لا نتعرض لضغط يفوق قدرتنا.",
        "options": [
          "Let's invite every visitor to arrive at the same time.",
          "Let's ask visitors to book a time slot so we don't get overwhelmed.",
          "Let's reserve time slots only for the organisers."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "Agreed. We can review the feedback before expanding the event.",
        "ar": "متفقون. يمكننا مراجعة الملاحظات قبل توسيع الفعالية.",
        "options": [
          "Agreed. We should expand the event before collecting feedback.",
          "Agreed. We can cancel the event without consulting anyone.",
          "Agreed. We can review the feedback before expanding the event."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "provided",
        "ar": "شريطة أن"
      },
      {
        "en": "time slot",
        "ar": "فترة زمنية محددة"
      },
      {
        "en": "overwhelmed",
        "ar": "مثقل بما يفوق القدرة"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "Why do they want visitors to book time slots?",
        "options": [
          "To manage visitor numbers",
          "To increase the price",
          "To exclude local residents"
        ],
        "answer": 0,
        "explanation": {
          "en": "Booking slots helps prevent the team from being overwhelmed.",
          "ar": "يساعد حجز الفترات الزمنية على منع الضغط المفرط على الفريق."
        }
      },
      {
        "kind": "blank",
        "prompt": "We can review the feedback before ___ the event.",
        "options": [
          "expand",
          "expanding",
          "expanded"
        ],
        "answer": 1,
        "explanation": {
          "en": "Before can be followed by an -ing form.",
          "ar": "يمكن أن تأتي صيغة ing بعد before."
        }
      }
    ]
  },
  {
    "id": "general-public-space",
    "level": "C1",
    "category": "daily",
    "en": "Balancing access to public space",
    "ar": "الموازنة بين استخدامات الأماكن العامة",
    "speakers": [
      {
        "en": "Urban planner",
        "ar": "مخطط حضري"
      },
      {
        "en": "Community representative",
        "ar": "ممثل المجتمع"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "The proposal would pedestrianise the square, but its implications for nearby businesses need closer scrutiny.",
        "ar": "سيحوّل المقترح الساحة إلى منطقة مخصصة للمشاة، لكن آثاره على الأنشطة التجارية المجاورة تحتاج إلى دراسة أدق.",
        "options": [
          "The proposal would pedestrianise the square, but its implications for nearby businesses need closer scrutiny.",
          "The proposal would widen the main road without changing the square.",
          "The proposal would close all nearby businesses permanently."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "I support the principle, although residents have raised concerns about deliveries and accessibility.",
        "ar": "أؤيد المبدأ، رغم أن السكان أثاروا مخاوف بشأن عمليات التوصيل وإمكانية الوصول.",
        "options": [
          "I oppose the principle because residents have requested more parking only.",
          "I support the principle, although residents have raised concerns about deliveries and accessibility.",
          "I support the principle because nobody has raised any concerns."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "A trial period could help us assess those concerns without committing to a permanent redesign.",
        "ar": "قد تساعدنا فترة تجريبية على تقييم هذه المخاوف دون الالتزام بإعادة تصميم دائمة.",
        "options": [
          "A permanent redesign would remove the need to assess those concerns.",
          "An immediate closure would allow us to disregard those concerns.",
          "A trial period could help us assess those concerns without committing to a permanent redesign."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "The evaluation should distinguish between temporary disruption and lasting effects on trade.",
        "ar": "ينبغي أن يميز التقييم بين الاضطراب المؤقت والآثار المستمرة على التجارة.",
        "options": [
          "The evaluation should distinguish between temporary disruption and lasting effects on trade.",
          "The evaluation should focus exclusively on the first day's sales.",
          "The evaluation should treat all disruption as permanent."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "We should also collect feedback from people with limited mobility, not merely from frequent visitors.",
        "ar": "ينبغي أيضاً جمع آراء الأشخاص محدودي القدرة على الحركة، لا الزوار المتكررين فحسب.",
        "options": [
          "We should collect feedback exclusively from frequent visitors.",
          "We should also collect feedback from people with limited mobility, not merely from frequent visitors.",
          "We should exclude people with limited mobility from the consultation."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "That would give us a more representative basis for deciding whether to retain or revise the scheme.",
        "ar": "سيوفر ذلك أساساً أكثر تمثيلاً لاتخاذ قرار بشأن الإبقاء على الخطة أو تعديلها.",
        "options": [
          "That would guarantee unanimous support for retaining the scheme.",
          "That would eliminate the need to consider any other evidence.",
          "That would give us a more representative basis for deciding whether to retain or revise the scheme."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "pedestrianise",
        "ar": "يحوّل إلى منطقة للمشاة"
      },
      {
        "en": "scrutiny",
        "ar": "فحص دقيق"
      },
      {
        "en": "limited mobility",
        "ar": "قدرة محدودة على الحركة"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What distinction should the evaluation make?",
        "options": [
          "Frequent visitors versus shop owners only",
          "Temporary disruption versus lasting trade effects",
          "Permanent redesign versus extra parking"
        ],
        "answer": 1,
        "explanation": {
          "en": "The representative distinguishes short-term disruption from lasting effects on trade.",
          "ar": "يميز ممثل المجتمع بين الاضطراب المؤقت والآثار المستمرة على التجارة."
        }
      },
      {
        "kind": "blank",
        "prompt": "The evaluation should distinguish ___ temporary disruption and lasting effects.",
        "options": [
          "amongst of",
          "through",
          "between"
        ],
        "answer": 2,
        "explanation": {
          "en": "Distinguish between X and Y is the standard construction.",
          "ar": "distinguish between X and Y هي الصيغة المعتادة للتمييز بين شيئين."
        }
      }
    ]
  }
];
