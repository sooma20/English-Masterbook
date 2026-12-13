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
  }
];
export const independentById=new Map(independentCatalog.map(x=>[x.id,x]));
export function independentRouteId(id:string){return 'skills-practice:'+id;}
export function independentFromRoute(route:unknown){return typeof route==='string'&&route.startsWith('skills-practice:')?independentById.get(route.slice('skills-practice:'.length)):undefined;}
