import type {CEFR} from '../curriculum/catalog.ts';
export type IndependentSkill='reading'|'listening'|'writing';
export type IndependentMeta={id:string;level:CEFR;en:string;ar:string;skill:IndependentSkill};
// Route metadata only: keep passages, audio and writing models lazy.
export const independentCatalog:readonly IndependentMeta[]=[
  {
    "id": "v5-read-a1-home",
    "level": "A1",
    "en": "A new home",
    "ar": "منزل جديد",
    "skill": "reading"
  },
  {
    "id": "v5-read-a2-market",
    "level": "A2",
    "en": "A trip to the market",
    "ar": "رحلة إلى السوق",
    "skill": "reading"
  },
  {
    "id": "v5-read-b1-library",
    "level": "B1",
    "en": "A reading club",
    "ar": "نادٍ للقراءة",
    "skill": "reading"
  },
  {
    "id": "v5-read-b2-transport",
    "level": "B2",
    "en": "Choosing public transport",
    "ar": "اختيار النقل العام",
    "skill": "reading"
  },
  {
    "id": "v5-read-c1-survey",
    "level": "C1",
    "en": "Interpreting survey results",
    "ar": "تفسير نتائج الاستبيانات",
    "skill": "reading"
  },
  {
    "id": "v5-read-a1-pet",
    "level": "A1",
    "en": "A pet at home",
    "ar": "حيوان أليف في المنزل",
    "skill": "reading"
  },
  {
    "id": "v5-read-a2-bicycle",
    "level": "A2",
    "en": "A repaired bicycle",
    "ar": "دراجة تم إصلاحها",
    "skill": "reading"
  },
  {
    "id": "v5-read-b1-neighbours",
    "level": "B1",
    "en": "A neighbourhood project",
    "ar": "مشروع في الحي",
    "skill": "reading"
  },
  {
    "id": "v5-read-b2-repair",
    "level": "B2",
    "en": "Repair rather than replace",
    "ar": "الإصلاح بدلاً من الاستبدال",
    "skill": "reading"
  },
  {
    "id": "v5-read-c1-archives",
    "level": "C1",
    "en": "What archives omit",
    "ar": "ما تغفله الأرشيفات",
    "skill": "reading"
  },
  {
    "id": "v5-read-a1-park",
    "level": "A1",
    "en": "A morning in the park",
    "ar": "صباح في الحديقة",
    "skill": "reading"
  },
  {
    "id": "v5-read-a2-course",
    "level": "A2",
    "en": "An evening art course",
    "ar": "دورة فن مسائية",
    "skill": "reading"
  },
  {
    "id": "v5-read-b1-hiking",
    "level": "B1",
    "en": "Preparing for a group walk",
    "ar": "الاستعداد لنزهة مشي جماعية",
    "skill": "reading"
  },
  {
    "id": "v5-read-b2-food-waste",
    "level": "B2",
    "en": "Reducing waste in a shared kitchen",
    "ar": "الحد من الهدر في مطبخ مشترك",
    "skill": "reading"
  },
  {
    "id": "v5-read-c1-translation",
    "level": "C1",
    "en": "The limits of literal translation",
    "ar": "حدود الترجمة الحرفية",
    "skill": "reading"
  },
  {
    "id": "v5-read-a1-school",
    "level": "A1",
    "en": "A school bag",
    "ar": "حقيبة مدرسية",
    "skill": "reading"
  },
  {
    "id": "v5-read-a2-birthday",
    "level": "A2",
    "en": "A birthday surprise",
    "ar": "مفاجأة عيد ميلاد",
    "skill": "reading"
  },
  {
    "id": "v5-read-b1-community-kitchen",
    "level": "B1",
    "en": "A community kitchen",
    "ar": "مطبخ مجتمعي",
    "skill": "reading"
  },
  {
    "id": "v5-read-b2-water-garden",
    "level": "B2",
    "en": "A garden that uses less water",
    "ar": "حديقة تستهلك مياهاً أقل",
    "skill": "reading"
  },
  {
    "id": "v5-read-c1-historical-exhibits",
    "level": "C1",
    "en": "Uncertainty in historical exhibitions",
    "ar": "عدم اليقين في المعارض التاريخية",
    "skill": "reading"
  },
  {
    "id": "v5-listen-a1-shop",
    "level": "A1",
    "en": "Shop opening hours",
    "ar": "ساعات عمل المتجر",
    "skill": "listening"
  },
  {
    "id": "v5-listen-a2-library",
    "level": "A2",
    "en": "A library message",
    "ar": "رسالة من المكتبة",
    "skill": "listening"
  },
  {
    "id": "v5-listen-b1-meeting",
    "level": "B1",
    "en": "A change of plans",
    "ar": "تغيير الخطط",
    "skill": "listening"
  },
  {
    "id": "v5-listen-b2-event",
    "level": "B2",
    "en": "Event arrangements",
    "ar": "ترتيبات الفعالية",
    "skill": "listening"
  },
  {
    "id": "v5-listen-c1-feedback",
    "level": "C1",
    "en": "A qualified recommendation",
    "ar": "توصية مشروطة",
    "skill": "listening"
  },
  {
    "id": "v5-listen-a1-breakfast",
    "level": "A1",
    "en": "Breakfast order",
    "ar": "طلب الإفطار",
    "skill": "listening"
  },
  {
    "id": "v5-listen-a2-swimming",
    "level": "A2",
    "en": "Swimming lesson",
    "ar": "درس سباحة",
    "skill": "listening"
  },
  {
    "id": "v5-listen-b1-parcel",
    "level": "B1",
    "en": "A delivery update",
    "ar": "تحديث بشأن شحنة",
    "skill": "listening"
  },
  {
    "id": "v5-listen-b2-museum",
    "level": "B2",
    "en": "A museum announcement",
    "ar": "إعلان من متحف",
    "skill": "listening"
  },
  {
    "id": "v5-listen-c1-workshop",
    "level": "C1",
    "en": "Reviewing a workshop",
    "ar": "تقييم ورشة عمل",
    "skill": "listening"
  },
  {
    "id": "v5-listen-a1-station",
    "level": "A1",
    "en": "A train announcement",
    "ar": "إعلان عن قطار",
    "skill": "listening"
  },
  {
    "id": "v5-listen-a2-clothes",
    "level": "A2",
    "en": "Trying on a jacket",
    "ar": "تجربة ارتداء سترة",
    "skill": "listening"
  },
  {
    "id": "v5-listen-b1-class",
    "level": "B1",
    "en": "An extra practice session",
    "ar": "جلسة تدريب إضافية",
    "skill": "listening"
  },
  {
    "id": "v5-listen-b2-booking",
    "level": "B2",
    "en": "A holiday booking update",
    "ar": "تحديث حجز عطلة",
    "skill": "listening"
  },
  {
    "id": "v5-listen-c1-design",
    "level": "C1",
    "en": "Assessing a design proposal",
    "ar": "تقييم مقترح تصميم",
    "skill": "listening"
  },
  {
    "id": "v5-listen-a1-phone-call",
    "level": "A1",
    "en": "A call from a friend",
    "ar": "مكالمة من صديق",
    "skill": "listening"
  },
  {
    "id": "v5-listen-a2-dentist-message",
    "level": "A2",
    "en": "A change of appointment",
    "ar": "تغيير موعد",
    "skill": "listening"
  },
  {
    "id": "v5-listen-b1-sports-centre",
    "level": "B1",
    "en": "An announcement at a sports centre",
    "ar": "إعلان في مركز رياضي",
    "skill": "listening"
  },
  {
    "id": "v5-listen-b2-book-club",
    "level": "B2",
    "en": "A book club organiser's message",
    "ar": "رسالة من منظم نادٍ للكتاب",
    "skill": "listening"
  },
  {
    "id": "v5-listen-c1-restoration",
    "level": "C1",
    "en": "Preserving a historic building",
    "ar": "الحفاظ على مبنى تاريخي",
    "skill": "listening"
  },
  {
    "id": "writing-a1-intro",
    "level": "A1",
    "en": "Introduce yourself",
    "ar": "عرّف بنفسك",
    "skill": "writing"
  },
  {
    "id": "writing-a2-invite",
    "level": "A2",
    "en": "Invite a friend",
    "ar": "دعوة صديق",
    "skill": "writing"
  },
  {
    "id": "writing-b1-experience",
    "level": "B1",
    "en": "Describe a learning experience",
    "ar": "صف تجربة تعلم",
    "skill": "writing"
  },
  {
    "id": "writing-b2-opinion",
    "level": "B2",
    "en": "Discuss remote learning",
    "ar": "ناقش التعلم عن بعد",
    "skill": "writing"
  },
  {
    "id": "writing-c1-evidence",
    "level": "C1",
    "en": "Evaluate a proposed policy",
    "ar": "قيّم سياسة مقترحة",
    "skill": "writing"
  },
  {
    "id": "writing-a1-room",
    "level": "A1",
    "en": "Describe your room",
    "ar": "صف غرفتك",
    "skill": "writing"
  },
  {
    "id": "writing-a2-return",
    "level": "A2",
    "en": "Return an item",
    "ar": "إرجاع سلعة",
    "skill": "writing"
  },
  {
    "id": "writing-b1-advice",
    "level": "B1",
    "en": "Advice for a new neighbour",
    "ar": "نصائح لجار جديد",
    "skill": "writing"
  },
  {
    "id": "writing-b2-library",
    "level": "B2",
    "en": "A library improvement proposal",
    "ar": "مقترح لتحسين المكتبة",
    "skill": "writing"
  },
  {
    "id": "writing-c1-digital",
    "level": "C1",
    "en": "Evaluate a digital access proposal",
    "ar": "تقييم مقترح للإتاحة الرقمية",
    "skill": "writing"
  },
  {
    "id": "writing-a1-weekend",
    "level": "A1",
    "en": "My weekend",
    "ar": "عطلة نهاية الأسبوع",
    "skill": "writing"
  },
  {
    "id": "writing-a2-appointment",
    "level": "A2",
    "en": "Change an appointment",
    "ar": "تغيير موعد",
    "skill": "writing"
  },
  {
    "id": "writing-b1-recipe",
    "level": "B1",
    "en": "Explain a favourite recipe",
    "ar": "شرح وصفة مفضلة",
    "skill": "writing"
  },
  {
    "id": "writing-b2-volunteer",
    "level": "B2",
    "en": "Recommend a volunteer programme",
    "ar": "التوصية ببرنامج تطوعي",
    "skill": "writing"
  },
  {
    "id": "writing-c1-reviews",
    "level": "C1",
    "en": "Assess the value of online reviews",
    "ar": "تقييم قيمة المراجعات الإلكترونية",
    "skill": "writing"
  },
  {
    "id": "writing-a1-breakfast",
    "level": "A1",
    "en": "My breakfast",
    "ar": "وجبة إفطاري",
    "skill": "writing"
  },
  {
    "id": "writing-a2-directions",
    "level": "A2",
    "en": "Directions to my house",
    "ar": "إرشادات الوصول إلى منزلي",
    "skill": "writing"
  },
  {
    "id": "writing-b1-mistake",
    "level": "B1",
    "en": "Learning from a mistake",
    "ar": "التعلم من خطأ",
    "skill": "writing"
  },
  {
    "id": "writing-b2-noise",
    "level": "B2",
    "en": "Responding to neighbourhood noise",
    "ar": "التعامل مع الضوضاء في الحي",
    "skill": "writing"
  },
  {
    "id": "writing-c1-metrics",
    "level": "C1",
    "en": "When performance measures distort behaviour",
    "ar": "عندما تشوّه مؤشرات الأداء السلوك",
    "skill": "writing"
  },
  {
    "id": "writing-a1-favourite-person",
    "level": "A1",
    "en": "A person I admire",
    "ar": "شخص أقدّره",
    "skill": "writing"
  },
  {
    "id": "writing-a2-lost-item",
    "level": "A2",
    "en": "Reporting a lost item",
    "ar": "الإبلاغ عن غرض مفقود",
    "skill": "writing"
  },
  {
    "id": "writing-b1-book-recommendation",
    "level": "B1",
    "en": "Recommend a book",
    "ar": "التوصية بكتاب",
    "skill": "writing"
  },
  {
    "id": "writing-b2-community-cycling",
    "level": "B2",
    "en": "Making cycling easier",
    "ar": "تسهيل ركوب الدراجات",
    "skill": "writing"
  },
  {
    "id": "writing-c1-remote-work-fairness",
    "level": "C1",
    "en": "Fairness in hybrid work",
    "ar": "الإنصاف في العمل الهجين",
    "skill": "writing"
  },
  {
    "id": "writing-a1-weather-day",
    "level": "A1",
    "en": "A rainy day",
    "ar": "يوم ممطر",
    "skill": "writing"
  },
  {
    "id": "writing-a2-course-enquiry",
    "level": "A2",
    "en": "Ask about a course",
    "ar": "الاستفسار عن دورة",
    "skill": "writing"
  },
  {
    "id": "writing-b1-travel-change",
    "level": "B1",
    "en": "A change of travel plans",
    "ar": "تغيير خطط السفر",
    "skill": "writing"
  },
  {
    "id": "writing-b2-food-waste-home",
    "level": "B2",
    "en": "Reducing household food waste",
    "ar": "تقليل هدر الطعام في المنزل",
    "skill": "writing"
  },
  {
    "id": "writing-c1-cultural-funding",
    "level": "C1",
    "en": "Funding local cultural activities",
    "ar": "تمويل الأنشطة الثقافية المحلية",
    "skill": "writing"
  }
];
export const independentById=new Map(independentCatalog.map(x=>[x.id,x]));
export function independentRouteId(id:string){return 'skills-practice:'+id;}
export function independentFromRoute(route:unknown){return typeof route==='string'&&route.startsWith('skills-practice:')?independentById.get(route.slice('skills-practice:'.length)):undefined;}
