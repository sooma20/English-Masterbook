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
  },
  {
    "id": "v5-read-a1-pet",
    "level": "A1",
    "en": "A pet at home",
    "ar": "حيوان أليف في المنزل",
    "skill": "reading",
    "passage": "Lina has a small cat called Coco. Every morning she gives Coco food and fresh water. Coco likes to sleep on the blue chair in the living room. Lina plays with her cat after school.",
    "translation": "لدى لينا قطة صغيرة اسمها كوكو. تعطيها كل صباح الطعام والماء العذب. تحب كوكو النوم على الكرسي الأزرق في غرفة المعيشة. تلعب لينا مع قطتها بعد المدرسة.",
    "prompt": "Where does Coco like to sleep?",
    "options": [
      "On the bed",
      "On the blue chair",
      "Under the table"
    ],
    "answer": 1,
    "explanation": {
      "en": "Coco likes to sleep on the blue chair.",
      "ar": "تحب كوكو النوم على الكرسي الأزرق."
    }
  },
  {
    "id": "v5-read-a2-bicycle",
    "level": "A2",
    "en": "A repaired bicycle",
    "ar": "دراجة تم إصلاحها",
    "skill": "reading",
    "passage": "Omar wanted to ride his bicycle to the park, but one tyre was flat. He took it to a repair shop in the morning. The mechanic replaced the damaged inner tube and checked the brakes. By lunchtime the bicycle was ready, so Omar rode to the park in the afternoon.",
    "translation": "أراد عمر الذهاب إلى الحديقة بدراجته، لكن أحد إطاراتها كان فارغاً من الهواء. أخذها إلى ورشة إصلاح صباحاً. استبدل الميكانيكي الأنبوب الداخلي التالف وفحص المكابح. أصبحت الدراجة جاهزة بحلول وقت الغداء، فذهب عمر بها إلى الحديقة بعد الظهر.",
    "prompt": "What did the mechanic replace?",
    "options": [
      "The brakes",
      "The seat",
      "The inner tube"
    ],
    "answer": 2,
    "explanation": {
      "en": "The mechanic replaced the damaged inner tube.",
      "ar": "استبدل الميكانيكي الأنبوب الداخلي التالف."
    }
  },
  {
    "id": "v5-read-b1-neighbours",
    "level": "B1",
    "en": "A neighbourhood project",
    "ar": "مشروع في الحي",
    "skill": "reading",
    "passage": "When an empty space near their apartment building became full of rubbish, several neighbours decided to turn it into a small garden. They collected tools, asked the owner for permission and agreed to work on Saturday mornings. Not everyone knew how to grow plants, but experienced gardeners shared their knowledge. Within a few months, the space became somewhere residents could meet and relax.",
    "translation": "عندما امتلأت مساحة خالية قرب مبنى شققهم بالنفايات، قرر عدد من الجيران تحويلها إلى حديقة صغيرة. جمعوا الأدوات وطلبوا الإذن من المالك واتفقوا على العمل صباح كل سبت. لم يكن الجميع يعرفون كيفية زراعة النباتات، لكن ذوي الخبرة شاركوا معرفتهم. وخلال بضعة أشهر أصبحت المساحة مكاناً يمكن للسكان الالتقاء والاسترخاء فيه.",
    "prompt": "How did the group deal with different levels of gardening experience?",
    "options": [
      "Experienced gardeners shared what they knew",
      "They employed only professional gardeners",
      "They cancelled the project"
    ],
    "answer": 0,
    "explanation": {
      "en": "Experienced residents helped those who were new to gardening.",
      "ar": "ساعد السكان ذوو الخبرة من كانوا حديثي العهد بالبستنة."
    }
  },
  {
    "id": "v5-read-b2-repair",
    "level": "B2",
    "en": "Repair rather than replace",
    "ar": "الإصلاح بدلاً من الاستبدال",
    "skill": "reading",
    "passage": "A community centre began hosting monthly repair sessions, where volunteers help residents fix household items. Although some repairs require specialist equipment, many common faults can be resolved with basic tools and patience. The organisers stress that the sessions are not intended to replace qualified professionals. Their aim is to encourage people to assess whether an item can be repaired before buying a replacement, while recognising when expert help is necessary.",
    "translation": "بدأ مركز مجتمعي تنظيم جلسات إصلاح شهرية يساعد فيها المتطوعون السكان على إصلاح الأدوات المنزلية. ورغم أن بعض الإصلاحات تتطلب معدات متخصصة، يمكن معالجة كثير من الأعطال الشائعة باستخدام أدوات بسيطة وقليل من الصبر. ويؤكد المنظمون أن الجلسات لا تهدف إلى الاستعاضة عن المهنيين المؤهلين. بل يسعون إلى تشجيع الناس على تقييم إمكانية إصلاح الشيء قبل شراء بديل له، مع إدراك متى تكون مساعدة المختص ضرورية.",
    "prompt": "What distinction do the organisers make?",
    "options": [
      "All repairs should be performed at home",
      "Repair sessions encourage assessment but do not replace expert help",
      "Replacement is always cheaper than repair"
    ],
    "answer": 1,
    "explanation": {
      "en": "The organisers distinguish accessible repairs from work requiring qualified professionals.",
      "ar": "يميز المنظمون بين الإصلاحات الممكنة بالأدوات البسيطة والعمل الذي يتطلب مهنيين مؤهلين."
    }
  },
  {
    "id": "v5-read-c1-archives",
    "level": "C1",
    "en": "What archives omit",
    "ar": "ما تغفله الأرشيفات",
    "skill": "reading",
    "passage": "Digital archives have made historical documents available to a much wider audience. Nevertheless, their apparent comprehensiveness can be misleading. Decisions about which records to preserve, digitise and describe influence what researchers are able to discover. Groups that produced fewer written records may remain underrepresented, even if the surviving documents are meticulously catalogued. Researchers should therefore examine not only the contents of an archive but also the processes that shaped its collection, and seek complementary evidence where possible.",
    "translation": "أتاحت الأرشيفات الرقمية الوثائق التاريخية لجمهور أوسع بكثير. ومع ذلك، قد يكون مظهر شموليتها مضللاً. فالقرارات المتعلقة بالسجلات التي تُحفظ وتُرقمن وتُوصف تؤثر في ما يستطيع الباحثون اكتشافه. وقد تظل الفئات التي أنتجت سجلات مكتوبة أقل ممثلة تمثيلاً ناقصاً، حتى لو فُهرست الوثائق الباقية بعناية فائقة. لذلك ينبغي للباحثين دراسة محتويات الأرشيف والعمليات التي شكلت مجموعته معاً، والبحث عن أدلة تكميلية حيثما أمكن.",
    "prompt": "What methodological approach does the author advocate?",
    "options": [
      "Treating digital archives as complete records",
      "Rejecting all carefully catalogued documents",
      "Examining how collections were formed and seeking other evidence"
    ],
    "answer": 2,
    "explanation": {
      "en": "The author recommends considering selection processes as well as surviving records.",
      "ar": "يوصي الكاتب بالنظر في عمليات الانتقاء إلى جانب السجلات الباقية."
    }
  },
  {
    "id": "v5-read-a1-park",
    "level": "A1",
    "en": "A morning in the park",
    "ar": "صباح في الحديقة",
    "skill": "reading",
    "passage": "Ali goes to the park on Sunday morning. He takes a bottle of water and an apple. He walks with his sister for thirty minutes. Then they sit under a tree and eat their snacks.",
    "translation": "يذهب علي إلى الحديقة صباح الأحد. يأخذ زجاجة ماء وتفاحة. يمشي مع أخته لمدة ثلاثين دقيقة. ثم يجلسان تحت شجرة ويتناولان وجبتيهما الخفيفتين.",
    "prompt": "Who walks with Ali?",
    "options": [
      "His brother",
      "His sister",
      "His father"
    ],
    "answer": 1,
    "explanation": {
      "en": "He walks with his sister.",
      "ar": "يمشي مع أخته."
    }
  },
  {
    "id": "v5-read-a2-course",
    "level": "A2",
    "en": "An evening art course",
    "ar": "دورة فن مسائية",
    "skill": "reading",
    "passage": "Nora signed up for an evening art course at the community centre. The first class was about drawing everyday objects. She brought pencils from home, but the teacher provided paper. Nora enjoyed the lesson and decided to practise drawing a different object every evening before the next class.",
    "translation": "سجلت نورة في دورة فن مسائية في المركز المجتمعي. كان الدرس الأول عن رسم الأشياء اليومية. أحضرت أقلام الرصاص من المنزل، لكن المعلمة وفرت الورق. استمتعت نورة بالدرس وقررت التدرب على رسم شيء مختلف كل مساء قبل الدرس التالي.",
    "prompt": "What did the teacher provide?",
    "options": [
      "Pencils",
      "Paint",
      "Paper"
    ],
    "answer": 2,
    "explanation": {
      "en": "The teacher provided the paper.",
      "ar": "وفرت المعلمة الورق."
    }
  },
  {
    "id": "v5-read-b1-hiking",
    "level": "B1",
    "en": "Preparing for a group walk",
    "ar": "الاستعداد لنزهة مشي جماعية",
    "skill": "reading",
    "passage": "A group of friends planned a walk in the hills. Their original route was quite long, but one friend had never been hiking before. Rather than leave anyone behind, they chose a shorter path with several places to rest. They checked the weather, packed lunch and agreed to walk at a comfortable pace. The trip took less time than expected, so they stopped at a village cafe afterwards.",
    "translation": "خططت مجموعة من الأصدقاء لنزهة مشي في التلال. كان مسارهم الأصلي طويلاً نسبياً، لكن أحد الأصدقاء لم يسبق له المشي في الطبيعة. وبدلاً من ترك أي شخص خلفهم، اختاروا مساراً أقصر فيه عدة أماكن للراحة. تحققوا من الطقس وجهزوا الغداء واتفقوا على المشي بسرعة مريحة. استغرقت الرحلة وقتاً أقل من المتوقع، فتوقفوا بعدها في مقهى بالقرية.",
    "prompt": "Why did they choose a shorter route?",
    "options": [
      "To accommodate a less experienced walker",
      "To avoid bringing lunch",
      "To reach the cafe before it opened"
    ],
    "answer": 0,
    "explanation": {
      "en": "They wanted everyone, including the beginner, to enjoy the walk.",
      "ar": "أرادوا أن يستمتع الجميع بالنزهة، بمن فيهم المبتدئ."
    }
  },
  {
    "id": "v5-read-b2-food-waste",
    "level": "B2",
    "en": "Reducing waste in a shared kitchen",
    "ar": "الحد من الهدر في مطبخ مشترك",
    "skill": "reading",
    "passage": "Residents of a shared house noticed that food was often thrown away because nobody remembered who had bought it or when it needed to be used. They introduced a labelled shelf for items that everyone could share and agreed to plan meals together once a week. Initially, some residents worried that the system would limit their freedom to shop. In practice, it reduced unnecessary purchases while allowing each person to keep private items separately. The arrangement worked because the rules were simple and participation was voluntary.",
    "translation": "لاحظ سكان منزل مشترك أن الطعام كثيراً ما يُرمى لأن أحداً لا يتذكر من اشتراه أو متى ينبغي استخدامه. خصصوا رفاً يحمل ملصقاً للأطعمة التي يمكن للجميع مشاركتها واتفقوا على التخطيط للوجبات معاً مرة في الأسبوع. في البداية خشي بعض السكان أن يحد النظام من حريتهم في التسوق. لكن عملياً قلل المشتريات غير الضرورية مع السماح لكل شخص بالاحتفاظ بأغراضه الخاصة منفصلة. نجح الترتيب لأن القواعد كانت بسيطة والمشاركة طوعية.",
    "prompt": "What helped the arrangement succeed?",
    "options": [
      "Strict control of everyone's purchases",
      "Simple rules and voluntary participation",
      "Removing all private food storage"
    ],
    "answer": 1,
    "explanation": {
      "en": "The arrangement balanced shared resources with individual choice.",
      "ar": "حقق الترتيب توازناً بين الموارد المشتركة وحرية الاختيار الفردي."
    }
  },
  {
    "id": "v5-read-c1-translation",
    "level": "C1",
    "en": "The limits of literal translation",
    "ar": "حدود الترجمة الحرفية",
    "skill": "reading",
    "passage": "A translator working on a collection of humorous essays faced a recurring dilemma. Reproducing every phrase literally preserved the surface structure of the original, but often failed to convey its intended humour. Replacing culturally specific references with familiar alternatives made the essays more accessible, yet risked obscuring the setting in which they were written. Rather than adopt a single rule, the translator considered the function of each passage. Where the cultural reference was essential to the author's argument, it was retained with a brief explanation. Where the joke depended primarily on wordplay, a carefully chosen equivalent could be more faithful to the intended effect than a literal rendering.",
    "translation": "واجه مترجم يعمل على مجموعة مقالات فكاهية معضلة متكررة. حافظت ترجمة كل عبارة حرفياً على البنية الظاهرية للأصل، لكنها كثيراً ما أخفقت في نقل الفكاهة المقصودة. وجعل استبدال الإشارات الثقافية الخاصة ببدائل مألوفة المقالات أسهل فهماً، لكنه هدد بإخفاء السياق الذي كُتبت فيه. وبدلاً من اعتماد قاعدة واحدة، نظر المترجم في وظيفة كل مقطع. فعندما كانت الإشارة الثقافية ضرورية لحجة الكاتب، أبقاها مع شرح موجز. وعندما اعتمدت النكتة أساساً على التلاعب بالألفاظ، كان اختيار مقابل مدروس أكثر وفاءً للأثر المقصود من الترجمة الحرفية.",
    "prompt": "Which principle guided the translator's decisions?",
    "options": [
      "Always preserve the original wording",
      "Always replace unfamiliar cultural references",
      "Consider the purpose and intended effect of each passage"
    ],
    "answer": 2,
    "explanation": {
      "en": "The translator chose a strategy according to each passage's function.",
      "ar": "اختار المترجم الاستراتيجية وفق وظيفة كل مقطع."
    }
  },
  {
    "id": "v5-read-a1-school",
    "level": "A1",
    "en": "A school bag",
    "ar": "حقيبة مدرسية",
    "skill": "reading",
    "passage": "Lina has a new green school bag. She puts two books, a pencil and a bottle of water in it. Her lunch is in a yellow box. She walks to school with her sister every morning.",
    "translation": "لدى لينا حقيبة مدرسية خضراء جديدة. تضع فيها كتابين وقلم رصاص وزجاجة ماء. غداؤها في علبة صفراء. تذهب سيراً إلى المدرسة مع أختها كل صباح.",
    "prompt": "What colour is Lina's lunch box?",
    "options": [
      "Yellow",
      "Green",
      "Blue"
    ],
    "answer": 0,
    "explanation": {
      "en": "Her lunch is in a yellow box.",
      "ar": "غداؤها في علبة صفراء."
    }
  },
  {
    "id": "v5-read-a2-birthday",
    "level": "A2",
    "en": "A birthday surprise",
    "ar": "مفاجأة عيد ميلاد",
    "skill": "reading",
    "passage": "On Friday, Adam planned a surprise for his friend Maya. He invited four friends to his flat and baked a chocolate cake. Maya thought they were going to watch a film together. When she arrived at seven, everyone was waiting in the living room. They ate the cake first and watched the film later.",
    "translation": "خطط آدم يوم الجمعة لمفاجأة صديقته مايا. دعا أربعة أصدقاء إلى شقته وخبز كعكة بالشوكولاتة. ظنت مايا أنهما سيشاهدان فيلماً معاً. عندما وصلت في السابعة، كان الجميع ينتظرون في غرفة المعيشة. تناولوا الكعكة أولاً وشاهدوا الفيلم لاحقاً.",
    "prompt": "What did the group do before watching the film?",
    "options": [
      "They went to a restaurant.",
      "They ate the cake.",
      "They bought a present."
    ],
    "answer": 1,
    "explanation": {
      "en": "The group ate the cake before watching the film.",
      "ar": "تناولت المجموعة الكعكة قبل مشاهدة الفيلم."
    }
  },
  {
    "id": "v5-read-b1-community-kitchen",
    "level": "B1",
    "en": "A community kitchen",
    "ar": "مطبخ مجتمعي",
    "skill": "reading",
    "passage": "A neighbourhood group started a weekly cooking session at a community centre. At first, the organisers hoped to teach simple recipes to people who lived alone. However, several participants asked whether they could bring their own family recipes instead. The organisers changed the format: each week, a different person now demonstrates a dish, while the rest help prepare it. The group has also created a shared recipe notebook. The sessions have become less formal than originally planned, but attendance has increased because participants feel that their own knowledge is valued.",
    "translation": "بدأت مجموعة من سكان الحي جلسة طبخ أسبوعية في مركز مجتمعي. في البداية، أمل المنظمون في تعليم وصفات بسيطة للأشخاص الذين يعيشون بمفردهم. لكن عدة مشاركين سألوا عما إذا كان بإمكانهم إحضار وصفاتهم العائلية بدلاً من ذلك. غيّر المنظمون طريقة الجلسات: يعرض الآن شخص مختلف كل أسبوع طريقة إعداد طبق، بينما يساعد الباقون في تحضيره. وأنشأت المجموعة أيضاً دفتراً مشتركاً للوصفات. أصبحت الجلسات أقل رسمية مما خُطط له أصلاً، لكن الحضور ازداد لأن المشاركين يشعرون بأن معارفهم موضع تقدير.",
    "prompt": "Why did attendance increase?",
    "options": [
      "The centre lowered its fees.",
      "The organisers offered longer lessons.",
      "Participants could share their own knowledge."
    ],
    "answer": 2,
    "explanation": {
      "en": "Participants became contributors rather than only learners.",
      "ar": "أصبح المشاركون مساهمين لا مجرد متعلمين."
    }
  },
  {
    "id": "v5-read-b2-water-garden",
    "level": "B2",
    "en": "A garden that uses less water",
    "ar": "حديقة تستهلك مياهاً أقل",
    "skill": "reading",
    "passage": "When a housing association decided to redesign its communal garden, residents initially disagreed about replacing the lawn. Some valued its appearance, while others pointed out that watering it during dry months was expensive. Instead of removing all the grass, the association kept a small central lawn for children and replaced the surrounding areas with drought-tolerant plants. Volunteers also installed a system to collect rainwater from a nearby roof. After one summer, water consumption had fallen, although maintenance costs had not yet decreased because the new plants needed regular care while becoming established. The committee therefore decided to evaluate the project over several seasons rather than judge it on the first year's figures alone.",
    "translation": "عندما قررت جمعية سكنية إعادة تصميم حديقتها المشتركة، اختلف السكان في البداية بشأن استبدال المسطح العشبي. قدّر بعضهم مظهره، بينما أشار آخرون إلى ارتفاع تكلفة ريه خلال الأشهر الجافة. وبدلاً من إزالة العشب كله، أبقت الجمعية مساحة عشبية صغيرة في الوسط للأطفال واستبدلت المناطق المحيطة بنباتات تتحمل الجفاف. كما ركّب المتطوعون نظاماً لجمع مياه الأمطار من سطح قريب. بعد صيف واحد، انخفض استهلاك المياه، لكن تكاليف الصيانة لم تنخفض بعد لأن النباتات الجديدة احتاجت إلى رعاية منتظمة أثناء استقرارها. لذلك قررت اللجنة تقييم المشروع على مدى عدة فصول بدلاً من الحكم عليه استناداً إلى أرقام السنة الأولى وحدها.",
    "prompt": "Why did the committee postpone its final evaluation?",
    "options": [
      "Early maintenance costs might not represent long-term performance.",
      "Water consumption had increased.",
      "Residents had decided to remove every plant."
    ],
    "answer": 0,
    "explanation": {
      "en": "The plants needed extra care during establishment, so first-year figures were incomplete evidence.",
      "ar": "احتاجت النباتات إلى رعاية إضافية في مرحلة الاستقرار، ولذلك لم تكن أرقام السنة الأولى دليلاً كافياً."
    }
  },
  {
    "id": "v5-read-c1-historical-exhibits",
    "level": "C1",
    "en": "Uncertainty in historical exhibitions",
    "ar": "عدم اليقين في المعارض التاريخية",
    "skill": "reading",
    "passage": "A museum preparing an exhibition on an abandoned settlement discovered that its collection contained several objects whose original purpose could not be established with certainty. Earlier catalogues had assigned precise functions to them, but subsequent scholarship suggested that these descriptions relied on assumptions rather than direct evidence. The curators debated whether to omit the objects or present them alongside competing interpretations. They eventually chose the latter approach, distinguishing what was known about each object from what could only be inferred. Some visitors initially found the labels less satisfying than conventional descriptions, yet interviews revealed that many appreciated seeing how historical knowledge is constructed. The exhibition demonstrated that communicating uncertainty need not undermine an institution's authority; it can instead help audiences understand the evidential basis and provisional nature of its claims.",
    "translation": "اكتشف متحف يعد معرضاً عن مستوطنة مهجورة أن مجموعته تضم عدة قطع لا يمكن تحديد غرضها الأصلي على وجه اليقين. كانت الفهارس السابقة قد نسبت إليها وظائف محددة، لكن الدراسات اللاحقة أشارت إلى أن هذه الأوصاف استندت إلى افتراضات لا إلى أدلة مباشرة. ناقش القيّمون على المعرض ما إذا كان ينبغي استبعاد القطع أم عرضها إلى جانب تفسيرات متنافسة. اختاروا في النهاية النهج الثاني، فميّزوا بين ما هو معروف عن كل قطعة وما لا يمكن سوى استنتاجه. وجد بعض الزوار في البداية أن البطاقات التوضيحية أقل إرضاءً من الأوصاف التقليدية، إلا أن المقابلات كشفت أن كثيرين قدّروا معرفة كيفية بناء المعرفة التاريخية. وأظهر المعرض أن الإفصاح عن عدم اليقين لا يقوّض بالضرورة موثوقية المؤسسة، بل يمكن أن يساعد الجمهور على فهم الأساس الاستدلالي لادعاءاتها وطبيعتها القابلة للمراجعة.",
    "prompt": "What does the exhibition suggest about institutional authority?",
    "options": [
      "Authority requires presenting a single definite interpretation.",
      "Transparency about uncertainty can improve understanding of claims.",
      "Uncertain objects should always be removed."
    ],
    "answer": 1,
    "explanation": {
      "en": "Showing evidence and its limitations helps visitors understand how claims are formed.",
      "ar": "يساعد عرض الأدلة وحدودها الزوار على فهم كيفية بناء الادعاءات."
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
  },
  {
    "id": "v5-listen-a1-breakfast",
    "level": "A1",
    "en": "Breakfast order",
    "ar": "طلب الإفطار",
    "skill": "listening",
    "audio": "I'd like a cheese sandwich and a cup of tea, please. No sugar in the tea.",
    "translation": "أود شطيرة جبن وكوب شاي من فضلك. دون سكر في الشاي.",
    "prompt": "What does the customer want to drink?",
    "options": [
      "Coffee",
      "Orange juice",
      "Tea"
    ],
    "answer": 2,
    "explanation": {
      "en": "The customer asks for a cup of tea.",
      "ar": "يطلب الزبون كوباً من الشاي."
    }
  },
  {
    "id": "v5-listen-a2-swimming",
    "level": "A2",
    "en": "Swimming lesson",
    "ar": "درس سباحة",
    "skill": "listening",
    "audio": "Your swimming lesson is on Thursday at half past six. Please bring a towel. You can borrow a swimming cap from reception if you don't have one.",
    "translation": "درس السباحة الخاص بك يوم الخميس عند السادسة والنصف. يرجى إحضار منشفة. يمكنك استعارة قبعة سباحة من الاستقبال إذا لم تكن لديك واحدة.",
    "prompt": "What must the learner bring?",
    "options": [
      "A towel",
      "A swimming cap",
      "A bottle of shampoo"
    ],
    "answer": 0,
    "explanation": {
      "en": "The speaker asks the learner to bring a towel.",
      "ar": "يطلب المتحدث من المتعلم إحضار منشفة."
    }
  },
  {
    "id": "v5-listen-b1-parcel",
    "level": "B1",
    "en": "A delivery update",
    "ar": "تحديث بشأن شحنة",
    "skill": "listening",
    "audio": "Hello, I'm calling about your delivery. We tried to deliver the parcel this morning, but nobody was at home. We can try again tomorrow, or you can collect it from our local office before six today. Please call us back to let us know which option you prefer.",
    "translation": "مرحباً، أتصل بخصوص توصيل شحنتك. حاولنا تسليم الطرد هذا الصباح، لكن لم يكن أحد في المنزل. يمكننا المحاولة غداً، أو يمكنك استلامه من مكتبنا المحلي قبل السادسة اليوم. يرجى الاتصال بنا لتخبرنا بالخيار الذي تفضله.",
    "prompt": "What should the recipient do?",
    "options": [
      "Pay for a new parcel",
      "Call back to choose a delivery option",
      "Wait at the office until tomorrow"
    ],
    "answer": 1,
    "explanation": {
      "en": "The caller asks the recipient to indicate their preferred option by phone.",
      "ar": "يطلب المتصل من المستلم تحديد الخيار المفضل عبر الهاتف."
    }
  },
  {
    "id": "v5-listen-b2-museum",
    "level": "B2",
    "en": "A museum announcement",
    "ar": "إعلان من متحف",
    "skill": "listening",
    "audio": "Due to conservation work, the paintings in the east gallery are temporarily unavailable. Visitors who have already booked a guided tour may join an alternative tour of the sculpture collection at no additional charge. If you would rather visit the paintings on another date, our reception staff can help you rearrange your booking.",
    "translation": "بسبب أعمال الصيانة والحفظ، لا يمكن مشاهدة اللوحات في القاعة الشرقية مؤقتاً. يستطيع الزوار الذين حجزوا جولة إرشادية الانضمام إلى جولة بديلة في مجموعة المنحوتات دون رسوم إضافية. وإذا كنتم تفضلون مشاهدة اللوحات في موعد آخر، يمكن لموظفي الاستقبال مساعدتكم على تعديل حجزكم.",
    "prompt": "Which option is offered at no additional charge?",
    "options": [
      "A private tour of the paintings",
      "A membership for the museum",
      "An alternative sculpture tour"
    ],
    "answer": 2,
    "explanation": {
      "en": "The announcement offers a sculpture tour as a free alternative.",
      "ar": "يعرض الإعلان جولة في المنحوتات بديلاً دون تكلفة إضافية."
    }
  },
  {
    "id": "v5-listen-c1-workshop",
    "level": "C1",
    "en": "Reviewing a workshop",
    "ar": "تقييم ورشة عمل",
    "skill": "listening",
    "audio": "Participants rated the workshop highly, but we should be cautious about equating satisfaction with learning. The questionnaire was completed immediately after the session, so it tells us little about whether participants retained the material or applied it later. I propose contacting a sample of attendees in three months and asking them for specific examples of how they used what they learned.",
    "translation": "قيّم المشاركون ورشة العمل تقييماً مرتفعاً، لكن ينبغي أن نحذر من مساواة الرضا بالتعلم. فقد استُكمل الاستبيان فور انتهاء الجلسة، ولذلك لا يخبرنا إلا بالقليل عن مدى احتفاظ المشاركين بالمادة أو تطبيقها لاحقاً. أقترح التواصل مع عينة من الحاضرين بعد ثلاثة أشهر وطلب أمثلة محددة على كيفية استخدامهم ما تعلموه.",
    "prompt": "Why does the speaker propose a follow-up?",
    "options": [
      "To assess whether learning was retained and applied",
      "To replace the workshop with a questionnaire",
      "To increase the original satisfaction ratings"
    ],
    "answer": 0,
    "explanation": {
      "en": "Immediate satisfaction does not establish lasting learning or application.",
      "ar": "لا يثبت الرضا الفوري استمرار التعلم أو تطبيقه."
    }
  },
  {
    "id": "v5-listen-a1-station",
    "level": "A1",
    "en": "A train announcement",
    "ar": "إعلان عن قطار",
    "skill": "listening",
    "audio": "The train to York leaves from platform three at ten o'clock. Please have your ticket ready.",
    "translation": "يغادر القطار المتجه إلى يورك من الرصيف الثالث عند الساعة العاشرة. يرجى تجهيز تذكرتكم.",
    "prompt": "Which platform does the train leave from?",
    "options": [
      "Platform three",
      "Platform two",
      "Platform ten"
    ],
    "answer": 0,
    "explanation": {
      "en": "The announcement says platform three.",
      "ar": "يذكر الإعلان الرصيف الثالث."
    }
  },
  {
    "id": "v5-listen-a2-clothes",
    "level": "A2",
    "en": "Trying on a jacket",
    "ar": "تجربة ارتداء سترة",
    "skill": "listening",
    "audio": "This jacket is available in blue and green. We don't have your size in blue today, but we have a green one you can try on. The blue jackets will arrive next Monday.",
    "translation": "تتوفر هذه السترة باللونين الأزرق والأخضر. لا يتوفر مقاسك باللون الأزرق اليوم، لكن لدينا سترة خضراء يمكنك تجربتها. ستصل السترات الزرقاء يوم الاثنين المقبل.",
    "prompt": "Which jacket can the customer try on today?",
    "options": [
      "A blue jacket",
      "A green jacket",
      "A black jacket"
    ],
    "answer": 1,
    "explanation": {
      "en": "The green jacket is available in the customer's size.",
      "ar": "السترة الخضراء متوفرة بمقاس الزبون."
    }
  },
  {
    "id": "v5-listen-b1-class",
    "level": "B1",
    "en": "An extra practice session",
    "ar": "جلسة تدريب إضافية",
    "skill": "listening",
    "audio": "Just a reminder that our usual photography class finishes next week. Several students asked for more practice with outdoor lighting, so I have arranged an optional session on Saturday morning. It is included in the course fee. If you want to join us, please send me a message by Thursday so I know how many people to expect.",
    "translation": "أذكركم بأن دورة التصوير المعتادة تنتهي الأسبوع المقبل. طلب عدة طلاب مزيداً من التدريب على الإضاءة الخارجية، لذلك رتبت جلسة اختيارية صباح السبت. وهي مشمولة في رسوم الدورة. إذا أردتم الانضمام إلينا، يرجى إرسال رسالة إلي بحلول الخميس حتى أعرف عدد الحاضرين المتوقع.",
    "prompt": "Why should students send a message by Thursday?",
    "options": [
      "To pay an additional fee",
      "To receive their final grades",
      "To help the teacher estimate attendance"
    ],
    "answer": 2,
    "explanation": {
      "en": "The teacher needs to know how many people will attend.",
      "ar": "تحتاج المعلمة إلى معرفة عدد الأشخاص الذين سيحضرون."
    }
  },
  {
    "id": "v5-listen-b2-booking",
    "level": "B2",
    "en": "A holiday booking update",
    "ar": "تحديث حجز عطلة",
    "skill": "listening",
    "audio": "I'm getting in touch regarding your cottage reservation. The owners have offered you an earlier check-in because the previous guests are leaving on Thursday rather than Friday. There is no extra charge, but the cleaning team still needs until midday to prepare the property. If you prefer your original arrival time, no action is required. Otherwise, please confirm the new time with us before travelling.",
    "translation": "أتواصل معكم بشأن حجز الكوخ. عرض المالكون عليكم تسجيل دخول أبكر لأن الضيوف السابقين سيغادرون يوم الخميس بدلاً من الجمعة. لا توجد رسوم إضافية، لكن فريق التنظيف يحتاج حتى الظهر لتجهيز المكان. إذا كنتم تفضلون وقت الوصول الأصلي فلا يلزم اتخاذ أي إجراء. وإلا يرجى تأكيد الوقت الجديد معنا قبل السفر.",
    "prompt": "What must guests do if they want the earlier check-in?",
    "options": [
      "Confirm the new arrival time",
      "Pay for extra cleaning",
      "Cancel the original reservation"
    ],
    "answer": 0,
    "explanation": {
      "en": "Guests only need to confirm if they want to change the arrival time.",
      "ar": "لا يحتاج الضيوف إلى التأكيد إلا إذا أرادوا تغيير وقت الوصول."
    }
  },
  {
    "id": "v5-listen-c1-design",
    "level": "C1",
    "en": "Assessing a design proposal",
    "ar": "تقييم مقترح تصميم",
    "skill": "listening",
    "audio": "The proposed redesign is visually appealing, and I can see why it has attracted enthusiastic feedback. My concern is that the consultation has mainly involved people who already use the service regularly. Those who find the current layout confusing may have stopped using it altogether and are therefore absent from the sample. Before approving the redesign, I would like us to observe a group of unfamiliar users completing everyday tasks. Their difficulties might reveal issues that experienced users no longer notice.",
    "translation": "التصميم الجديد المقترح جذاب بصرياً، وأتفهم سبب تلقيه آراء متحمسة. ما يقلقني هو أن المشاورات شملت في الغالب أشخاصاً يستخدمون الخدمة بانتظام بالفعل. وربما توقف من يجدون التصميم الحالي مربكاً عن استخدامه تماماً، ولذلك غابوا عن العينة. قبل اعتماد التصميم الجديد، أود أن نراقب مجموعة من المستخدمين غير المعتادين على الخدمة وهم ينجزون مهام يومية. فقد تكشف الصعوبات التي يواجهونها عن مشكلات لم يعد المستخدمون ذوو الخبرة يلاحظونها.",
    "prompt": "What limitation in the consultation concerns the speaker?",
    "options": [
      "The redesign has received no feedback",
      "The sample may exclude people who struggled with the service",
      "Experienced users were deliberately excluded"
    ],
    "answer": 1,
    "explanation": {
      "en": "Regular users may not represent people who found the service difficult and stopped using it.",
      "ar": "قد لا يمثل المستخدمون المنتظمون الأشخاص الذين وجدوا الخدمة صعبة وتوقفوا عن استخدامها."
    }
  },
  {
    "id": "v5-listen-a1-phone-call",
    "level": "A1",
    "en": "A call from a friend",
    "ar": "مكالمة من صديق",
    "skill": "listening",
    "audio": "Hi, Sara. It's Emma. I'm at the cinema now. Our film starts at six thirty, not seven. I've got your ticket. Please meet me by the front door at six fifteen.",
    "translation": "مرحباً سارة. معك إيما. أنا في السينما الآن. يبدأ فيلمنا في السادسة والنصف، وليس السابعة. تذكرتك معي. قابليني من فضلك عند الباب الأمامي في السادسة والربع.",
    "prompt": "When should Sara meet Emma?",
    "options": [
      "At six thirty",
      "At seven",
      "At six fifteen"
    ],
    "answer": 2,
    "explanation": {
      "en": "Emma asks Sara to meet her at six fifteen.",
      "ar": "تطلب إيما من سارة مقابلتها في السادسة والربع."
    }
  },
  {
    "id": "v5-listen-a2-dentist-message",
    "level": "A2",
    "en": "A change of appointment",
    "ar": "تغيير موعد",
    "skill": "listening",
    "audio": "Hello, this is the receptionist at Oak Dental Clinic. I'm calling about your appointment on Tuesday morning. The dentist will be away that day, so we can offer you Wednesday at eleven or Thursday at two. Please call us before five today to confirm which time suits you. You don't need to book a new appointment online.",
    "translation": "مرحباً، معك موظف الاستقبال في عيادة أوك للأسنان. أتصل بشأن موعدك صباح الثلاثاء. سيكون طبيب الأسنان غائباً ذلك اليوم، ولذلك يمكننا أن نعرض عليك الأربعاء في الحادية عشرة أو الخميس في الثانية. اتصل بنا قبل الخامسة اليوم لتأكيد الوقت الذي يناسبك. لا تحتاج إلى حجز موعد جديد عبر الإنترنت.",
    "prompt": "What should the patient do today?",
    "options": [
      "Call the clinic to choose a new time.",
      "Book a new appointment online.",
      "Visit the clinic at two."
    ],
    "answer": 0,
    "explanation": {
      "en": "The receptionist asks the patient to call before five to confirm a new time.",
      "ar": "يطلب موظف الاستقبال من المريض الاتصال قبل الخامسة لتأكيد موعد جديد."
    }
  },
  {
    "id": "v5-listen-b1-sports-centre",
    "level": "B1",
    "en": "An announcement at a sports centre",
    "ar": "إعلان في مركز رياضي",
    "skill": "listening",
    "audio": "Good afternoon, everyone. A quick reminder for people attending the beginners' tennis course this weekend. Because the outdoor courts are being cleaned, Saturday's lesson will take place in the sports hall. Please wear shoes suitable for indoor use. You won't need to bring a racket if you don't own one; we have some available at reception. Sunday's lesson will return to the outdoor courts, as long as the weather stays dry. We will send a message on Saturday evening if anything changes.",
    "translation": "مساء الخير للجميع. تذكير سريع لمن يحضرون دورة التنس للمبتدئين في نهاية هذا الأسبوع. بسبب تنظيف الملاعب الخارجية، سيقام درس السبت في الصالة الرياضية. يرجى ارتداء أحذية مناسبة للاستخدام داخل الصالة. لن تحتاجوا إلى إحضار مضرب إذا لم يكن لديكم واحد؛ تتوفر بعض المضارب في الاستقبال. سيعود درس الأحد إلى الملاعب الخارجية ما دام الطقس جافاً. سنرسل رسالة مساء السبت إذا تغير أي شيء.",
    "prompt": "Where will Saturday's lesson take place?",
    "options": [
      "On the outdoor courts",
      "In the sports hall",
      "At reception"
    ],
    "answer": 1,
    "explanation": {
      "en": "The outdoor courts are being cleaned, so Saturday's lesson is indoors.",
      "ar": "تُنظف الملاعب الخارجية، لذلك سيقام درس السبت داخل الصالة."
    }
  },
  {
    "id": "v5-listen-b2-book-club",
    "level": "B2",
    "en": "A book club organiser's message",
    "ar": "رسالة من منظم نادٍ للكتاب",
    "skill": "listening",
    "audio": "Before we decide which book to discuss next month, I'd like to address the feedback from our last meeting. Several members said they struggled to finish the novel within two weeks, particularly those balancing work and family commitments. Rather than choose a shorter book every time, I suggest that we alternate between shorter and longer selections and allow an additional week for the latter. We could also circulate a few optional discussion questions in advance, so people who haven't finished reading can still contribute without having the ending revealed. Let me know whether that sounds workable before I finalise the schedule.",
    "translation": "قبل أن نقرر الكتاب الذي سنناقشه الشهر المقبل، أود تناول الملاحظات الواردة من اجتماعنا الأخير. قال عدة أعضاء إنهم واجهوا صعوبة في إنهاء الرواية خلال أسبوعين، خصوصاً من يوازنون بين العمل والالتزامات العائلية. وبدلاً من اختيار كتاب أقصر في كل مرة، أقترح التناوب بين الكتب الأقصر والأطول وإتاحة أسبوع إضافي للأخيرة. ويمكننا أيضاً توزيع بعض أسئلة النقاش الاختيارية مسبقاً، حتى يتمكن من لم ينتهوا من القراءة من المشاركة دون كشف النهاية لهم. أخبروني ما إذا كان ذلك قابلاً للتطبيق قبل أن أعتمد الجدول.",
    "prompt": "What change does the organiser suggest for longer books?",
    "options": [
      "Remove them from the reading list.",
      "Discuss their endings in advance.",
      "Allow an extra week to read them."
    ],
    "answer": 2,
    "explanation": {
      "en": "The organiser proposes alternating book lengths and giving more time for longer selections.",
      "ar": "يقترح المنظم التناوب بين أطوال الكتب وإتاحة وقت إضافي للكتب الأطول."
    }
  },
  {
    "id": "v5-listen-c1-restoration",
    "level": "C1",
    "en": "Preserving a historic building",
    "ar": "الحفاظ على مبنى تاريخي",
    "skill": "listening",
    "audio": "The difficulty with this restoration proposal is not simply the cost of replacing damaged materials. Some of the proposed alterations would make the building easier to maintain, but they would also remove features that reveal how it was originally constructed. We should distinguish between interventions necessary for public safety and changes made primarily for convenience. Wherever possible, I would favour repairs that can be reversed without damaging the original structure. That would preserve options for future conservators, who may have access to techniques we do not currently possess. I'm not arguing that the building should remain untouched; rather, our interventions should be proportionate to the problem and supported by a clear record of what has been changed.",
    "translation": "لا تكمن صعوبة مقترح الترميم هذا في تكلفة استبدال المواد التالفة فحسب. فبعض التعديلات المقترحة ستجعل صيانة المبنى أسهل، لكنها ستزيل أيضاً سمات تكشف كيفية تشييده أصلاً. ينبغي أن نميز بين التدخلات الضرورية للسلامة العامة والتغييرات التي تُجرى أساساً للتيسير. وحيثما أمكن، أفضّل إصلاحات يمكن التراجع عنها دون إلحاق الضرر بالبنية الأصلية. فمن شأن ذلك إبقاء الخيارات مفتوحة أمام مختصي الترميم في المستقبل، الذين قد تتوفر لهم تقنيات لا نملكها حالياً. لا أدعو إلى ترك المبنى دون أي تدخل، بل إلى أن تتناسب تدخلاتنا مع المشكلة وتستند إلى سجل واضح لما تم تغييره.",
    "prompt": "Why does the speaker favour reversible repairs?",
    "options": [
      "They preserve options for future conservation work.",
      "They guarantee that all repairs will be cheaper.",
      "They eliminate the need for safety improvements."
    ],
    "answer": 0,
    "explanation": {
      "en": "Future conservators may have better techniques, so reversible repairs preserve their choices.",
      "ar": "قد تتوفر لمختصي الترميم مستقبلاً تقنيات أفضل، لذلك تحافظ الإصلاحات القابلة للتراجع على خياراتهم."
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
  },
  {
    "id": "writing-a1-room",
    "level": "A1",
    "en": "Describe your room",
    "ar": "صف غرفتك",
    "prompt": "Write 30–50 words about a room. Say what is in it, where two things are and what you like about it.",
    "instruction": "اكتب 30–50 كلمة عن غرفة. اذكر محتوياتها ومكان شيئين فيها وما تحبه فيها.",
    "model": "My room is small and bright. There is a bed next to the window. My books are on a shelf above the desk. I have a green chair. I like my room because it is quiet.",
    "criteria": [
      "Name several objects",
      "Describe two locations",
      "Give one reason you like the room"
    ]
  },
  {
    "id": "writing-a2-return",
    "level": "A2",
    "en": "Return an item",
    "ar": "إرجاع سلعة",
    "prompt": "Write 50–70 words to a shop explaining why you want to return an item. Include when you bought it, the problem and your request.",
    "instruction": "اكتب 50–70 كلمة إلى متجر تشرح فيها سبب رغبتك في إرجاع سلعة. اذكر موعد شرائها والمشكلة وطلبك.",
    "model": "Dear Customer Service, I bought a blue jacket from your shop last Saturday. Unfortunately, it is too small for me. I have not worn it outside, and I still have the receipt. Could I exchange it for a larger size? If that size is not available, I would like a refund. Thank you for your help.",
    "criteria": [
      "Identify the item and purchase date",
      "Explain the reason for returning it",
      "Make a polite request"
    ]
  },
  {
    "id": "writing-b1-advice",
    "level": "B1",
    "en": "Advice for a new neighbour",
    "ar": "نصائح لجار جديد",
    "prompt": "Write 80–120 words giving a new neighbour practical advice about settling into your area. Suggest two activities and explain why they are useful.",
    "instruction": "اكتب 80–120 كلمة تقدم فيها لجار جديد نصائح عملية للاستقرار في منطقتك. اقترح نشاطين واشرح فائدتهما.",
    "model": "Welcome to the neighbourhood! I suggest visiting the small market on Saturday morning. You can buy fresh vegetables there and meet people who live nearby. It is also worth joining the walking group that meets outside the library every Wednesday. The members are friendly, and they know many interesting places in the area. If you need information about local buses, ask at the community centre. They have free maps and can explain the different routes. I hope these suggestions help you feel at home. Please let me know if you have any questions.",
    "criteria": [
      "Give two practical suggestions",
      "Explain the benefit of each",
      "Use a friendly and appropriate tone"
    ]
  },
  {
    "id": "writing-b2-library",
    "level": "B2",
    "en": "A library improvement proposal",
    "ar": "مقترح لتحسين المكتبة",
    "prompt": "Write 120–160 words proposing two improvements to a public library. Explain who would benefit, consider a possible limitation and recommend which improvement should come first.",
    "instruction": "اكتب 120–160 كلمة تقترح فيها تحسينين لمكتبة عامة. اشرح من سيستفيد وناقش قيداً محتملاً وحدد التحسين الذي ينبغي البدء به.",
    "model": "Our public library could become more useful by extending its evening opening hours and creating a dedicated quiet study area. Longer hours would particularly benefit people who work during the day and students who need somewhere to study after classes. A quiet area, meanwhile, would provide a suitable environment for readers who find the busy main room distracting. Both proposals would involve costs. Extending opening hours would require additional staffing, whereas creating a quiet area might reduce the space available for other activities. I recommend introducing the quiet area first, using an existing room and gathering feedback from visitors. The library could then survey demand for evening access before committing to a permanent change in its timetable. This gradual approach would allow the management to improve services without assuming that every proposed change is equally urgent.",
    "criteria": [
      "Explain two improvements and beneficiaries",
      "Consider a realistic limitation",
      "Prioritise one change with reasons"
    ]
  },
  {
    "id": "writing-c1-digital",
    "level": "C1",
    "en": "Evaluate a digital access proposal",
    "ar": "تقييم مقترح للإتاحة الرقمية",
    "prompt": "Write 150–200 words evaluating a proposal to replace all paper notices from a local authority with digital messages. Discuss efficiency, accessibility and a practical compromise.",
    "instruction": "اكتب 150–200 كلمة تقيّم فيها مقترح استبدال جميع الإشعارات الورقية الصادرة عن جهة محلية برسائل رقمية. ناقش الكفاءة وإمكانية الوصول وحلاً وسطاً عملياً.",
    "model": "Replacing paper notices with digital messages could reduce printing costs and enable a local authority to distribute information more rapidly. Digital updates can also be corrected without producing another printed notice, which is particularly valuable when arrangements change unexpectedly. However, the proposal assumes that residents have reliable internet access and sufficient confidence to use online services. Even those who own a suitable device may overlook messages because of technical difficulties or the sheer volume of digital communication. A universal transition could therefore exclude some of the people who most need timely information. Rather than eliminating paper immediately, the authority should make digital delivery the default while retaining an accessible paper option. Residents should be able to select their preferred channel without completing a complicated application. The authority could monitor delivery failures, feedback and operating costs during a trial period before reviewing the policy. This approach acknowledges the potential efficiencies of digital communication without treating accessibility as an inconvenience. Ultimately, the effectiveness of the system should be measured by whether residents receive and understand important information, not merely by reductions in printing expenditure.",
    "criteria": [
      "Weigh efficiency against accessibility",
      "Identify a practical compromise",
      "Develop a qualified evidence-oriented conclusion"
    ]
  },
  {
    "id": "writing-a1-weekend",
    "level": "A1",
    "en": "My weekend",
    "ar": "عطلة نهاية الأسبوع",
    "prompt": "Write 30–50 words about your weekend. Say what you do, where you go and who you meet.",
    "instruction": "اكتب 30–50 كلمة عن عطلة نهاية الأسبوع. اذكر ما تفعله وأين تذهب ومن تقابل.",
    "model": "On Saturday I go to the park with my sister. We walk near the lake and buy some juice. On Sunday I stay at home and cook lunch. In the evening I call my friend.",
    "criteria": [
      "Describe weekend activities",
      "Name a place",
      "Say who you meet"
    ]
  },
  {
    "id": "writing-a2-appointment",
    "level": "A2",
    "en": "Change an appointment",
    "ar": "تغيير موعد",
    "prompt": "Write 50–70 words asking to change an appointment. Give a reason and suggest two alternative times.",
    "instruction": "اكتب 50–70 كلمة تطلب فيها تغيير موعد. اذكر السبب واقترح وقتين بديلين.",
    "model": "Hello, I have an appointment with you on Tuesday morning, but I need to take my mother to the station at that time. Could we meet on Wednesday at ten instead? I am also free on Thursday afternoon after three. Please let me know which time is better for you. Thank you for your understanding.",
    "criteria": [
      "Explain the reason",
      "Offer two alternative times",
      "Make a polite request"
    ]
  },
  {
    "id": "writing-b1-recipe",
    "level": "B1",
    "en": "Explain a favourite recipe",
    "ar": "شرح وصفة مفضلة",
    "prompt": "Write 80–120 words explaining how to prepare a simple meal. Include ingredients, ordered steps and a serving suggestion.",
    "instruction": "اكتب 80–120 كلمة تشرح فيها طريقة إعداد وجبة بسيطة. اذكر المكونات والخطوات بالترتيب واقتراحاً للتقديم.",
    "model": "My favourite quick meal is a vegetable omelette. You need two eggs, a small onion, a tomato, some oil and a little salt. First, chop the onion and tomato into small pieces. Heat the oil in a frying pan and cook the onion until it becomes soft. Next, add the tomato and stir for a minute. Beat the eggs in a bowl with the salt, then pour them into the pan. Cook until the eggs are completely set. Serve the omelette with bread and a fresh salad. You can also add herbs if you like.",
    "criteria": [
      "List ingredients",
      "Sequence the preparation clearly",
      "Suggest how to serve the meal"
    ]
  },
  {
    "id": "writing-b2-volunteer",
    "level": "B2",
    "en": "Recommend a volunteer programme",
    "ar": "التوصية ببرنامج تطوعي",
    "prompt": "Write 120–160 words recommending a volunteer programme for young adults. Explain two benefits, a challenge and a practical response.",
    "instruction": "اكتب 120–160 كلمة توصي فيها ببرنامج تطوعي للشباب. اشرح فائدتين وتحدياً وحلاً عملياً.",
    "model": "I recommend establishing a weekend gardening programme for young adults in our town. Participants could help maintain public gardens while learning practical skills from experienced volunteers. The programme would also create opportunities for people from different backgrounds to meet and work towards a shared goal. Unlike a formal course, it would allow participants to see the results of their efforts immediately. However, regular attendance might be difficult for those who have jobs or family responsibilities. To address this challenge, organisers should offer short shifts and allow volunteers to register for individual sessions rather than commit to every weekend. Basic equipment and clear instructions should be provided so that beginners can participate safely. A small trial involving one garden would help organisers understand demand before expanding the programme. Feedback from volunteers and local residents could guide future improvements.",
    "criteria": [
      "Explain two benefits",
      "Address a realistic challenge",
      "Recommend a feasible implementation"
    ]
  },
  {
    "id": "writing-c1-reviews",
    "level": "C1",
    "en": "Assess the value of online reviews",
    "ar": "تقييم قيمة المراجعات الإلكترونية",
    "prompt": "Write 150–200 words assessing whether online customer reviews should guide purchasing decisions. Consider bias, useful evidence and a balanced approach.",
    "instruction": "اكتب 150–200 كلمة تقيّم فيها مدى ملاءمة الاعتماد على مراجعات العملاء الإلكترونية في قرارات الشراء. ناقش التحيز والأدلة المفيدة ونهجاً متوازناً.",
    "model": "Online customer reviews can provide information that conventional product descriptions rarely convey, particularly concerning durability, usability and after-sales service. Nevertheless, their apparent independence should not be mistaken for reliability. People who have unusually positive or negative experiences may be more inclined to publish reviews, while incentives can influence the opinions that appear on a platform. Consequently, an average rating may conceal substantial differences in customer expectations and circumstances. A more informative approach is to examine recurring observations across detailed reviews, paying attention to whether reviewers describe comparable conditions of use. Recent comments may be especially relevant when a product has undergone significant changes, although older accounts can still reveal long-term weaknesses. Consumers should also distinguish factual descriptions from subjective preferences and consult independent testing where available. None of these precautions guarantees a satisfactory purchase, but together they reduce dependence on isolated anecdotes. Ultimately, reviews are best regarded as one source of evidence among several, rather than as a substitute for evaluating whether a product meets an individual's actual requirements.",
    "criteria": [
      "Evaluate selection and incentive bias",
      "Explain how to identify useful evidence",
      "Reach a nuanced conclusion"
    ]
  },
  {
    "id": "writing-a1-breakfast",
    "level": "A1",
    "en": "My breakfast",
    "ar": "وجبة إفطاري",
    "prompt": "Write 30–50 words about your usual breakfast. Say what you eat, what you drink and when you eat.",
    "instruction": "اكتب 30–50 كلمة عن إفطارك المعتاد. اذكر ما تأكله وما تشربه ومتى تتناول الإفطار.",
    "model": "I eat breakfast at seven every morning. I usually have bread, eggs and an apple. I drink a glass of milk. On Fridays I eat with my family in the kitchen.",
    "criteria": [
      "Name foods",
      "Name a drink",
      "Give a time"
    ]
  },
  {
    "id": "writing-a2-directions",
    "level": "A2",
    "en": "Directions to my house",
    "ar": "إرشادات الوصول إلى منزلي",
    "prompt": "Write 50–70 words giving a visitor directions from a bus stop to your house. Include two landmarks and a final instruction.",
    "instruction": "اكتب 50–70 كلمة ترشد فيها زائراً من موقف الحافلة إلى منزلك. اذكر معلمين بارزين وتعليمة أخيرة.",
    "model": "When you get off the bus, walk straight along King Street until you see the bakery. Turn left there and continue past the small park. My house is opposite the pharmacy, next to a building with a red door. Please ring the bell marked Ahmed when you arrive. I will come downstairs to meet you.",
    "criteria": [
      "Give a clear route",
      "Include two landmarks",
      "End with an arrival instruction"
    ]
  },
  {
    "id": "writing-b1-mistake",
    "level": "B1",
    "en": "Learning from a mistake",
    "ar": "التعلم من خطأ",
    "prompt": "Write 80–120 words about a mistake you made while organising an activity. Explain what happened, how you responded and what you would do differently.",
    "instruction": "اكتب 80–120 كلمة عن خطأ ارتكبته أثناء تنظيم نشاط. اشرح ما حدث وكيف تعاملت معه وما ستفعله بطريقة مختلفة.",
    "model": "Last month I organised a picnic for several friends. I chose a lovely spot beside a river, but I forgot to check whether there were any toilets nearby. When we arrived, we realised that the nearest facilities were a long walk away. I apologised and suggested moving to a park closer to the town centre. Everyone agreed, and we still had an enjoyable afternoon. Since then, I have made a short checklist before planning group activities. Next time, I will visit the location in advance and ask everyone about their needs before choosing a place.",
    "criteria": [
      "Describe the mistake",
      "Explain your response",
      "Identify a future improvement"
    ]
  },
  {
    "id": "writing-b2-noise",
    "level": "B2",
    "en": "Responding to neighbourhood noise",
    "ar": "التعامل مع الضوضاء في الحي",
    "prompt": "Write 120–160 words proposing a fair solution to noise in a residential building. Consider two perspectives and suggest a practical agreement.",
    "instruction": "اكتب 120–160 كلمة تقترح فيها حلاً عادلاً للضوضاء في مبنى سكني. تناول وجهتي نظر واقترح اتفاقاً عملياً.",
    "model": "Residents in our building have recently complained about noise from evening gatherings. People who start work early need sufficient rest, while other residents reasonably wish to invite friends into their homes. A complete ban on gatherings would be unnecessarily restrictive and difficult to enforce. Instead, I suggest agreeing on quiet hours between ten at night and seven in the morning. During these hours, residents should keep music at a low volume and avoid moving heavy furniture. Anyone planning an unusually large gathering could inform nearby neighbours in advance, although this would not remove the obligation to respect quiet hours. The building manager could arrange a short meeting to discuss the proposal and collect suggestions from residents who cannot attend. After one month, the agreement should be reviewed to see whether complaints have decreased. This approach protects people's rest without preventing ordinary social activities.",
    "criteria": [
      "Represent both perspectives",
      "Propose specific measures",
      "Explain why the agreement is fair"
    ]
  },
  {
    "id": "writing-c1-metrics",
    "level": "C1",
    "en": "When performance measures distort behaviour",
    "ar": "عندما تشوّه مؤشرات الأداء السلوك",
    "prompt": "Write 150–200 words evaluating the use of numerical targets to assess public services. Discuss their benefits, unintended incentives and safeguards.",
    "instruction": "اكتب 150–200 كلمة تقيّم فيها استخدام الأهداف الرقمية لتقييم الخدمات العامة. ناقش فوائدها والحوافز غير المقصودة والضمانات الوقائية.",
    "model": "Numerical targets can make public services more accountable by identifying delays and allowing managers to compare performance over time. However, a measure becomes problematic when meeting the target takes precedence over achieving the underlying objective. A service assessed solely by the number of enquiries resolved each day, for instance, may encourage staff to close straightforward cases quickly while postponing complex ones. The resulting statistics could suggest improvement even as the experience of vulnerable users deteriorates. Abandoning measurement altogether would nevertheless make it harder to identify persistent shortcomings or justify the allocation of additional resources. A more defensible approach would combine quantitative indicators with qualitative evidence, including feedback from users whose cases required substantial assistance. Managers should also examine how outcomes vary across different groups rather than relying exclusively on aggregate figures. Periodic reviews could establish whether particular targets are producing undesirable incentives and whether alternative measures would better reflect service quality. Ultimately, indicators should inform professional judgement rather than replace it. Their value depends on how accurately they represent the outcomes that the institution exists to deliver.",
    "criteria": [
      "Explain the value of measurement",
      "Analyse unintended incentives",
      "Propose safeguards and a qualified conclusion"
    ]
  },
  {
    "id": "writing-a1-favourite-person",
    "level": "A1",
    "en": "A person I admire",
    "ar": "شخص أقدّره",
    "prompt": "Write 30–50 words. Describe a person you admire. Say who the person is, what they do and why you like them.",
    "instruction": "اكتب 30–50 كلمة. صِف شخصاً تقدّره. اذكر من هو وماذا يفعل ولماذا تحبه.",
    "model": "My aunt is a teacher. She lives near our house. She is kind and funny. We often cook together on Fridays. I like her because she listens to me and helps me when I have a problem.",
    "criteria": [
      "Identify the person",
      "Describe their life or character",
      "Give a reason for admiring them"
    ]
  },
  {
    "id": "writing-a2-lost-item",
    "level": "A2",
    "en": "Reporting a lost item",
    "ar": "الإبلاغ عن غرض مفقود",
    "prompt": "Write 50–70 words. Write a message to a lost property office. Describe the missing item, say where you last saw it and explain how staff can contact you.",
    "instruction": "اكتب 50–70 كلمة. اكتب رسالة إلى مكتب المفقودات. صِف الغرض المفقود، واذكر أين رأيته آخر مرة، ووضّح كيف يمكن للموظفين التواصل معك.",
    "model": "Hello, I think I left my small black backpack on the number twelve bus yesterday afternoon. I was sitting near the back of the bus. The bag contains a blue notebook and a bottle of water. Could you please check whether anyone has found it? You can contact me by replying to this email. Thank you for your help.",
    "criteria": [
      "Describe the missing object",
      "Give the last known location",
      "Request help and provide a contact method"
    ]
  },
  {
    "id": "writing-b1-book-recommendation",
    "level": "B1",
    "en": "Recommend a book",
    "ar": "التوصية بكتاب",
    "prompt": "Write 80–120 words. Recommend a book you have read, or invent one. Describe its main idea without revealing the ending, explain what you liked and identify a suitable reader.",
    "instruction": "اكتب 80–120 كلمة. أوصِ بكتاب قرأته أو ابتكر كتاباً خيالياً. صِف فكرته الرئيسية دون كشف النهاية، واشرح ما أعجبك فيه وحدد القارئ المناسب له.",
    "model": "I would recommend a novel called The Quiet Island. It follows a young woman who moves to a small island to look after her grandfather. At first, she feels lonely, but she gradually discovers the stories of the people who live there. What I enjoyed most was the way the author described ordinary conversations and small acts of kindness. The story is easy to follow, although some chapters are quite emotional. I think it would suit readers who enjoy realistic characters and a gentle pace. It is also a good choice for learners who want to practise everyday English.",
    "criteria": [
      "Introduce the book without spoilers",
      "Support your recommendation with details",
      "Identify the intended audience"
    ]
  },
  {
    "id": "writing-b2-community-cycling",
    "level": "B2",
    "en": "Making cycling easier",
    "ar": "تسهيل ركوب الدراجات",
    "prompt": "Write 120–160 words. Write a proposal to encourage cycling in a town. Explain two barriers, recommend practical measures and suggest how to evaluate their success.",
    "instruction": "اكتب 120–160 كلمة. اكتب مقترحاً لتشجيع ركوب الدراجات في بلدة. اشرح عائقين، وأوصِ بإجراءات عملية واقترح طريقة لتقييم نجاحها.",
    "model": "Many residents would cycle more often if they felt that their journeys were safe and convenient. At present, two major barriers are busy roads and the lack of secure bicycle parking near shops and public buildings. The town could address the first problem by creating protected routes along streets that connect residential areas with schools and shopping districts. It should also install covered bicycle racks at popular destinations. These improvements would require funding, so I would recommend beginning with a small network rather than attempting to redesign every road immediately. After six months, the council could count bicycle journeys along the new routes and survey both existing cyclists and residents who previously avoided cycling. It should also monitor reported collisions. Combining these measures would help determine whether the scheme is attracting new users and improving safety, rather than simply moving existing cyclists to different streets.",
    "criteria": [
      "Explain two concrete barriers",
      "Recommend realistic interventions",
      "Propose meaningful evaluation measures"
    ]
  },
  {
    "id": "writing-c1-remote-work-fairness",
    "level": "C1",
    "en": "Fairness in hybrid work",
    "ar": "الإنصاف في العمل الهجين",
    "prompt": "Write 150–200 words. Evaluate whether hybrid working arrangements can be fair to employees whose roles require them to work on site. Consider different needs, trade-offs and a defensible policy.",
    "instruction": "اكتب 150–200 كلمة. قيّم مدى إنصاف ترتيبات العمل الهجين للموظفين الذين تتطلب وظائفهم الحضور إلى مقر العمل. ناقش الاحتياجات المختلفة والمفاضلات واقترح سياسة يمكن تبريرها.",
    "model": "Hybrid working is often presented as a universal benefit, yet the ability to work remotely varies considerably between occupations. Employees whose responsibilities require physical presence may reasonably feel disadvantaged if flexibility is offered only to office-based colleagues. Nevertheless, imposing identical working arrangements on everyone would not necessarily produce a fair outcome. A policy that prevented remote work for administrative staff, for example, would remove a benefit without improving conditions for those who must remain on site. A more equitable approach would begin by recognising the underlying needs that flexibility addresses, such as commuting difficulties, caring responsibilities and control over personal time. On-site employees might benefit from more predictable schedules, opportunities to exchange shifts or greater discretion over start and finish times. Such measures would need to be balanced against staffing requirements and service continuity. Employers should explain the criteria used to allocate flexibility and provide a transparent process for reviewing individual requests. Ultimately, fairness should be assessed in terms of meaningful opportunities and constraints rather than identical privileges. Regular consultation with different occupational groups would help reveal whether the policy is reducing disparities or merely creating new ones.",
    "criteria": [
      "Distinguish equality from equity",
      "Evaluate competing operational and personal needs",
      "Propose transparent safeguards"
    ]
  },
  {
    "id": "writing-a1-weather-day",
    "level": "A1",
    "en": "A rainy day",
    "ar": "يوم ممطر",
    "prompt": "Write 30–50 words. Describe a rainy day. Say what the weather is like, what you wear and what you do indoors.",
    "instruction": "اكتب 30–50 كلمة. صِف يوماً ممطراً. اذكر كيف يكون الطقس وما ترتديه وما تفعله في الداخل.",
    "model": "It is raining today, and the sky is grey. I wear a warm coat when I go outside. In the afternoon, I stay at home, read a book and drink tea with my brother.",
    "criteria": [
      "Describe the weather",
      "Mention appropriate clothing",
      "Describe an indoor activity"
    ]
  },
  {
    "id": "writing-a2-course-enquiry",
    "level": "A2",
    "en": "Ask about a course",
    "ar": "الاستفسار عن دورة",
    "prompt": "Write 50–70 words. Write an email asking about a weekend cooking course. Explain why you are interested and ask about the schedule, cost and equipment.",
    "instruction": "اكتب 50–70 كلمة. اكتب بريداً إلكترونياً للاستفسار عن دورة طبخ في نهاية الأسبوع. اشرح سبب اهتمامك واسأل عن الجدول والتكلفة والأدوات.",
    "model": "Dear course organiser, I saw your advertisement for a weekend cooking course. I would like to learn how to prepare simple meals for my family. Could you tell me when the next course starts and how much it costs? I would also like to know whether I need to bring my own cooking equipment. Thank you. I look forward to your reply.",
    "criteria": [
      "Explain the purpose of the message",
      "Ask all three practical questions",
      "Use a polite opening and closing"
    ]
  },
  {
    "id": "writing-b1-travel-change",
    "level": "B1",
    "en": "A change of travel plans",
    "ar": "تغيير خطط السفر",
    "prompt": "Write 80–120 words. Describe a journey that did not go as planned. Explain the original plan, the unexpected event and how you adapted.",
    "instruction": "اكتب 80–120 كلمة. صِف رحلة لم تسر كما كان مخططاً لها. اشرح الخطة الأصلية والحدث غير المتوقع وكيف تكيفت معه.",
    "model": "Last summer, my cousin and I planned to spend a day in a coastal town. We had bought train tickets and arranged to meet a friend at the beach. When we reached the station, we discovered that our train had been cancelled because of a technical problem. Instead of giving up, we checked the bus timetable and found a service to a different town nearby. We told our friend about the change, and she agreed to meet us there. Although we arrived later than expected, we enjoyed the trip. I learned that having an alternative plan can make travelling less stressful.",
    "criteria": [
      "Establish the original plan",
      "Describe the disruption clearly",
      "Explain the response and lesson learned"
    ]
  },
  {
    "id": "writing-b2-food-waste-home",
    "level": "B2",
    "en": "Reducing household food waste",
    "ar": "تقليل هدر الطعام في المنزل",
    "prompt": "Write 120–160 words. Write an article suggesting how households can reduce food waste. Explain two causes, offer practical solutions and consider one limitation.",
    "instruction": "اكتب 120–160 كلمة. اكتب مقالاً يقترح طرقاً لتقليل هدر الطعام في المنازل. اشرح سببين للهدر وقدّم حلولاً عملية وناقش أحد القيود.",
    "model": "Household food waste often results from buying more than we need and forgetting about ingredients that are already in the fridge. Special offers can make large quantities appear economical, even when a family cannot consume them before they spoil. One practical solution is to check cupboards and plan a few meals before shopping. This makes it easier to buy suitable quantities and use ingredients in several dishes. Another useful habit is to store leftovers safely and decide when to eat them rather than leaving them indefinitely. However, meal planning can be difficult for people with unpredictable schedules or limited storage space. Flexible recipes and smaller shopping trips may be more appropriate for these households. The aim should not be to follow a perfect plan every week, but to develop habits that suit everyday routines. Small, consistent changes can reduce waste while saving money.",
    "criteria": [
      "Explain two causes of waste",
      "Offer specific practical measures",
      "Recognise a limitation and adapt the advice"
    ]
  },
  {
    "id": "writing-c1-cultural-funding",
    "level": "C1",
    "en": "Funding local cultural activities",
    "ar": "تمويل الأنشطة الثقافية المحلية",
    "prompt": "Write 150–200 words. Evaluate whether a local authority should prioritise funding for widely attended cultural events or smaller community-led projects. Discuss competing criteria and recommend a balanced approach.",
    "instruction": "اكتب 150–200 كلمة. قيّم ما إذا كان ينبغي لسلطة محلية إعطاء أولوية التمويل للفعاليات الثقافية ذات الحضور الكبير أم للمشاريع الصغيرة التي يقودها المجتمع. ناقش معايير متنافسة وأوصِ بنهج متوازن.",
    "model": "Allocating public funding to cultural activities requires more than identifying the events that attract the largest audiences. Large festivals can generate substantial economic activity, raise the profile of a town and offer experiences that smaller organisations may struggle to provide. Their popularity, however, does not necessarily mean that they serve every section of the population. Community-led projects can engage people whose interests or circumstances are poorly represented in mainstream programmes. They may also foster sustained relationships between participants rather than offering a brief annual attraction. Conversely, small initiatives can face difficulties demonstrating their impact, particularly when they lack administrative resources. A balanced funding system should therefore assess proposals against several criteria, including accessibility, artistic quality, financial viability and the benefits expected for participants. A proportion of the budget could support major events, while smaller grants could be reserved for projects with strong local involvement. Application requirements should be proportionate to the amount requested, so that inexperienced groups are not excluded by excessive bureaucracy. Evaluating the programme through attendance figures, participant feedback and evidence of continued engagement would provide a fuller picture of its value than any single measure.",
    "criteria": [
      "Compare both funding priorities",
      "Identify multiple evaluation criteria",
      "Recommend an inclusive funding mechanism"
    ]
  }
];
