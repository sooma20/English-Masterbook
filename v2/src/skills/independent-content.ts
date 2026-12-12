import type {CEFR} from '../curriculum/catalog.ts';
export type Comprehension={id:string;level:CEFR;en:string;ar:string;skill:'reading'|'listening';passage?:string;audio?:string;translation:string;prompt:string;options:string[];answer:number;explanation:{en:string;ar:string}};
export type WritingTask={id:string;level:CEFR;en:string;ar:string;prompt:string;instruction:string;model:string;criteria:string[]};
export const independentReading:Comprehension[]=[
  {
    "id": "v5-read-a1-home",
    "level": "A1",
    "en": "A new home",
    "ar": "منزل جديد",
    "skill": "reading",
    "passage": "Maha lives in a small house with her family. There are two bedrooms and a garden. She eats breakfast in the kitchen. On Friday she helps her father in the garden.",
    "translation": "تعيش مها في منزل صغير مع أسرتها. توجد غرفتا نوم وحديقة. تتناول الإفطار في المطبخ. يوم الجمعة تساعد والدها في الحديقة.",
    "prompt": "Where does Maha eat breakfast?",
    "options": [
      "In the kitchen",
      "In the garden",
      "In her bedroom"
    ],
    "answer": 0,
    "explanation": {
      "en": "She eats breakfast in the kitchen.",
      "ar": "تتناول الإفطار في المطبخ."
    }
  },
  {
    "id": "v5-read-a2-market",
    "level": "A2",
    "en": "A trip to the market",
    "ar": "رحلة إلى السوق",
    "skill": "reading",
    "passage": "Yesterday I went to the market to buy food for dinner. I bought some tomatoes and cheese, but the bakery was closed. I decided to buy bread near my house instead. On my way home I met an old friend.",
    "translation": "ذهبت أمس إلى السوق لشراء طعام العشاء. اشتريت بعض الطماطم والجبن، لكن المخبز كان مغلقاً. قررت شراء الخبز قرب منزلي بدلاً من ذلك. وفي طريق العودة التقيت صديقاً قديماً.",
    "prompt": "Why did the writer decide to buy bread near home?",
    "options": [
      "The bread was expensive",
      "The bakery was closed",
      "The friend wanted bread"
    ],
    "answer": 1,
    "explanation": {
      "en": "The market bakery was closed.",
      "ar": "كان مخبز السوق مغلقاً."
    }
  },
  {
    "id": "v5-read-b1-library",
    "level": "B1",
    "en": "A reading club",
    "ar": "نادٍ للقراءة",
    "skill": "reading",
    "passage": "Our library started a reading club last month. Members choose a different book every four weeks and discuss it at the end of the month. At first I was nervous about speaking in front of the group, but the other members encouraged me. Now I look forward to sharing my opinion and hearing other perspectives.",
    "translation": "أطلقت مكتبتنا نادياً للقراءة الشهر الماضي. يختار الأعضاء كتاباً مختلفاً كل أربعة أسابيع ويناقشونه في نهاية الشهر. في البداية كنت متوتراً بشأن التحدث أمام المجموعة، لكن الأعضاء الآخرين شجعوني. والآن أتطلع إلى مشاركة رأيي وسماع وجهات نظر أخرى.",
    "prompt": "How has the writer's attitude changed?",
    "options": [
      "The writer no longer enjoys reading",
      "The writer prefers to leave the club",
      "The writer now enjoys sharing opinions"
    ],
    "answer": 2,
    "explanation": {
      "en": "Encouragement helped the writer become more comfortable participating.",
      "ar": "ساعد التشجيع الكاتب على الشعور براحة أكبر في المشاركة."
    }
  },
  {
    "id": "v5-read-b2-transport",
    "level": "B2",
    "en": "Choosing public transport",
    "ar": "اختيار النقل العام",
    "skill": "reading",
    "passage": "A town introduced a discounted bus pass to reduce traffic. Although the pass attracted many commuters, several residents still preferred driving because the buses did not run frequently in their neighborhoods. The council decided to improve the timetable before extending the discount. The experience showed that reducing prices alone was not sufficient to change travel habits.",
    "translation": "طرحت بلدة اشتراك حافلات مخفضاً للحد من الازدحام. ورغم أن الاشتراك جذب كثيراً من الركاب، ظل بعض السكان يفضلون القيادة لأن الحافلات لم تكن تمر كثيراً في أحيائهم. قرر المجلس تحسين الجدول قبل تمديد الخصم. وأظهرت التجربة أن خفض الأسعار وحده لا يكفي لتغيير عادات التنقل.",
    "prompt": "What did the council decide to improve first?",
    "options": [
      "The bus timetable",
      "The price of cars",
      "The number of parking spaces"
    ],
    "answer": 0,
    "explanation": {
      "en": "Infrequent service was a barrier, so the council prioritized the timetable.",
      "ar": "كانت قلة الرحلات عائقاً، ولذلك أعطى المجلس الأولوية للجدول."
    }
  },
  {
    "id": "v5-read-c1-survey",
    "level": "C1",
    "en": "Interpreting survey results",
    "ar": "تفسير نتائج الاستبيانات",
    "skill": "reading",
    "passage": "A survey found that people who volunteered regularly reported higher levels of life satisfaction. The finding is encouraging, but it does not establish that volunteering causes greater satisfaction. People who already feel satisfied may be more inclined to volunteer, and other factors such as income or social networks could influence both outcomes. A carefully designed longitudinal study would help clarify the direction of the association.",
    "translation": "وجد استبيان أن الأشخاص الذين يتطوعون بانتظام أفادوا بمستويات أعلى من الرضا عن الحياة. والنتيجة مشجعة، لكنها لا تثبت أن التطوع يسبب زيادة الرضا. فقد يكون الأشخاص الراضون أصلاً أكثر ميلاً للتطوع، وقد تؤثر عوامل أخرى مثل الدخل أو العلاقات الاجتماعية في النتيجتين. وقد تساعد دراسة طولية مصممة بعناية على توضيح اتجاه الارتباط.",
    "prompt": "What is the author's principal caution?",
    "options": [
      "Volunteering always lowers satisfaction",
      "The association does not establish causation",
      "Longitudinal studies cannot examine change"
    ],
    "answer": 1,
    "explanation": {
      "en": "Alternative explanations mean that an association alone is insufficient evidence of causation.",
      "ar": "تعني التفسيرات البديلة أن الارتباط وحده ليس دليلاً كافياً على السببية."
    }
  }
];
export const independentListening:Comprehension[]=[
  {
    "id": "v5-listen-a1-shop",
    "level": "A1",
    "en": "Shop opening hours",
    "ar": "ساعات عمل المتجر",
    "skill": "listening",
    "audio": "The shop opens at eight in the morning and closes at five in the afternoon.",
    "translation": "يفتح المتجر في الثامنة صباحاً ويغلق في الخامسة مساءً.",
    "prompt": "When does the shop close?",
    "options": [
      "At eight",
      "At five",
      "At six"
    ],
    "answer": 1,
    "explanation": {
      "en": "The speaker says five in the afternoon.",
      "ar": "يذكر المتحدث الخامسة مساءً."
    }
  },
  {
    "id": "v5-listen-a2-library",
    "level": "A2",
    "en": "A library message",
    "ar": "رسالة من المكتبة",
    "skill": "listening",
    "audio": "Your library book is due on Tuesday. You can return it at the desk or use the return box outside the library after closing time.",
    "translation": "يحين موعد إعادة كتابك للمكتبة يوم الثلاثاء. يمكنك إعادته إلى المكتب أو استخدام صندوق الإرجاع خارج المكتبة بعد الإغلاق.",
    "prompt": "When is the book due?",
    "options": [
      "Monday",
      "Friday",
      "Tuesday"
    ],
    "answer": 2,
    "explanation": {
      "en": "The due date is Tuesday.",
      "ar": "موعد الإرجاع يوم الثلاثاء."
    }
  },
  {
    "id": "v5-listen-b1-meeting",
    "level": "B1",
    "en": "A change of plans",
    "ar": "تغيير الخطط",
    "skill": "listening",
    "audio": "Hi Sara, our study group was going to meet at the library, but it is closed for repairs. Let's meet at the cafe across the street at four instead. Bring your grammar notes if you can.",
    "translation": "مرحباً سارة، كنا سنلتقي في المكتبة ضمن مجموعتنا الدراسية، لكنها مغلقة للإصلاحات. لنلتقِ في المقهى المقابل عند الرابعة بدلاً من ذلك. أحضري ملاحظات القواعد إن استطعت.",
    "prompt": "Where will the group meet?",
    "options": [
      "At the cafe",
      "At the library",
      "At Sara's house"
    ],
    "answer": 0,
    "explanation": {
      "en": "The library is closed, so they will meet at the cafe.",
      "ar": "المكتبة مغلقة، ولذلك سيلتقون في المقهى."
    }
  },
  {
    "id": "v5-listen-b2-event",
    "level": "B2",
    "en": "Event arrangements",
    "ar": "ترتيبات الفعالية",
    "skill": "listening",
    "audio": "We have received more registrations than expected. Rather than turn people away, we have arranged a larger room on the ground floor. The start time remains unchanged, but please arrive fifteen minutes early to collect your badge.",
    "translation": "تلقينا تسجيلات أكثر مما توقعنا. وبدلاً من رفض حضور بعض الأشخاص، رتبنا قاعة أكبر في الطابق الأرضي. يبقى موعد البدء كما هو، لكن يرجى الوصول قبل خمس عشرة دقيقة لاستلام الشارة.",
    "prompt": "What has changed?",
    "options": [
      "The start time",
      "The room",
      "The registration fee"
    ],
    "answer": 1,
    "explanation": {
      "en": "A larger room has been arranged; the start time is unchanged.",
      "ar": "تم ترتيب قاعة أكبر، ولم يتغير وقت البدء."
    }
  },
  {
    "id": "v5-listen-c1-feedback",
    "level": "C1",
    "en": "A qualified recommendation",
    "ar": "توصية مشروطة",
    "skill": "listening",
    "audio": "The pilot scheme appears promising, particularly in areas with reliable transport links. Nevertheless, the evidence is not yet robust enough to justify a nationwide expansion. I would recommend extending the trial to a wider range of communities before committing further resources.",
    "translation": "يبدو المشروع التجريبي واعداً، لا سيما في المناطق ذات وسائل النقل الموثوقة. ومع ذلك، ليست الأدلة قوية بما يكفي لتبرير التوسع على مستوى البلاد. أوصي بتوسيع التجربة لتشمل مجموعة أكبر من المجتمعات قبل تخصيص موارد إضافية.",
    "prompt": "What does the speaker recommend?",
    "options": [
      "Immediate nationwide expansion",
      "Ending the pilot immediately",
      "Extending the trial before committing more resources"
    ],
    "answer": 2,
    "explanation": {
      "en": "The speaker recommends gathering wider evidence through an extended trial.",
      "ar": "يوصي المتحدث بجمع أدلة أوسع من خلال تمديد التجربة."
    }
  }
];
export const independentWriting:WritingTask[]=[
  {
    "id": "writing-a1-intro",
    "level": "A1",
    "en": "Introduce yourself",
    "ar": "عرّف بنفسك",
    "prompt": "Write 30–50 words introducing yourself. Include a name (real or fictional), where you live, what you do and one thing you like.",
    "instruction": "اكتب 30–50 كلمة للتعريف بنفسك. اذكر اسماً حقيقياً أو خيالياً، ومكان إقامتك، وما تفعله، وشيئاً تحبه.",
    "model": "I am Sam. I live in a small town with my family. I study English in the evening. I like music and football. At the weekend, I meet my friends in the park.",
    "criteria": [
      "Introduce yourself",
      "Mention where you live and what you do",
      "Include one personal interest"
    ]
  },
  {
    "id": "writing-a2-invite",
    "level": "A2",
    "en": "Invite a friend",
    "ar": "دعوة صديق",
    "prompt": "Write 50–70 words inviting a friend to an activity. Give the date, time and place, and ask for a reply.",
    "instruction": "اكتب 50–70 كلمة لدعوة صديق إلى نشاط. اذكر اليوم والوقت والمكان واطلب الرد.",
    "model": "Hi Alex, would you like to have lunch with me on Saturday? We can meet at one o'clock at the cafe near the library. I have not seen you for a long time, and I would love to catch up. Please let me know if you can come. See you soon!",
    "criteria": [
      "State the invitation clearly",
      "Include date, time and place",
      "Request a reply"
    ]
  },
  {
    "id": "writing-b1-experience",
    "level": "B1",
    "en": "Describe a learning experience",
    "ar": "صف تجربة تعلم",
    "prompt": "Write 80–120 words about a challenge you faced while learning something. Describe the difficulty, your response and what you learned.",
    "instruction": "اكتب 80–120 كلمة عن تحدٍّ واجهته أثناء تعلم شيء ما. صف الصعوبة وكيف تعاملت معها وما تعلمته.",
    "model": "Last year I started learning to cook. At first, I found it difficult to follow several instructions at the same time. I often forgot an ingredient or spent too long preparing a meal. Instead of giving up, I chose one simple recipe and practiced it each week. I also asked a friend for advice. Gradually, I became more confident and began trying new dishes. The experience taught me that regular practice is more useful than trying to learn everything at once. Now I enjoy cooking for my family.",
    "criteria": [
      "Describe a specific challenge",
      "Explain actions and outcome",
      "Use past tenses and linking words"
    ]
  },
  {
    "id": "writing-b2-opinion",
    "level": "B2",
    "en": "Discuss remote learning",
    "ar": "ناقش التعلم عن بعد",
    "prompt": "Write 120–160 words discussing advantages and disadvantages of remote learning, then give your own reasoned view.",
    "instruction": "اكتب 120–160 كلمة تناقش مزايا التعلم عن بعد وعيوبه ثم اعرض رأيك المدعوم بالأسباب.",
    "model": "Remote learning gives students greater flexibility, particularly when they have work or family commitments. It also allows learners in different locations to access courses that might otherwise be unavailable. However, studying online can make it harder to stay motivated. Students may miss face-to-face discussions, and not everyone has a quiet place or a reliable internet connection. In my view, remote learning works best when courses combine clear weekly objectives with regular opportunities for interaction. Teachers should provide feedback and encourage learners to collaborate rather than simply upload materials. Where possible, occasional in-person meetings can help strengthen relationships and give students additional support. Ultimately, the quality of the learning experience depends less on the location of the classroom than on thoughtful course design and the support available to each learner.",
    "criteria": [
      "Present both advantages and disadvantages",
      "Support your position with reasons",
      "Use coherent paragraphs and connectors"
    ]
  },
  {
    "id": "writing-c1-evidence",
    "level": "C1",
    "en": "Evaluate a proposed policy",
    "ar": "قيّم سياسة مقترحة",
    "prompt": "Write 150–200 words evaluating a proposal to make public transport free. Discuss likely benefits, limitations and evidence needed before implementation.",
    "instruction": "اكتب 150–200 كلمة لتقييم مقترح جعل النقل العام مجانياً. ناقش الفوائد المحتملة والقيود والأدلة اللازمة قبل التنفيذ.",
    "model": "Making public transport free could improve access to employment and education, particularly for households with limited incomes. It might also encourage some motorists to leave their cars at home, reducing congestion and emissions. These benefits, however, should not be assumed to follow automatically from removing fares. If services are unreliable or routes fail to serve residential areas, passengers may continue to prefer private vehicles. A free-fare policy would also require a sustainable funding arrangement, especially if higher demand necessitates additional services. Before adopting the proposal nationwide, authorities should conduct trials in communities with different population densities and transport networks. Evaluation should consider changes in ridership, journey times, accessibility, operating costs and traffic volumes, rather than focusing solely on the number of tickets issued. A comparison with similar areas that retain fares could help distinguish the effect of the policy from wider changes in travel behaviour. On balance, free transport merits consideration, but its effectiveness depends on service quality and the ability to finance improvements over the long term.",
    "criteria": [
      "Distinguish potential benefits from demonstrated effects",
      "Address counterarguments and practical limitations",
      "Propose relevant evidence and a qualified conclusion"
    ]
  }
];
