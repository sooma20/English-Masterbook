const pair=(ar:string,en:string)=>({ar,en});
export const templateRows=[
 {id:'support',label:pair('طلب دعم فني','Request technical support'),subject:'Support request',body:'Hi [Name],\n\nWe are experiencing an issue with [system]. Could you please help us investigate it?\n\nThe issue occurs when [details]. We can share the relevant logs if required.\n\nThank you for your support.\nBest regards,\n[Your name]',ar:'طلب الدعم الفني مع وصف النظام والمشكلة وإتاحة السجلات عند الحاجة.'},
 {id:'update',label:pair('تحديث حالة العمل','Status update'),subject:'Project status update',body:'Dear [Name],\n\nHere is the latest update on [activity].\n\nCompleted: [completed activities]\nIn progress: [current activities]\nOutstanding: [remaining items]\n\nI will share further updates as soon as they are available.\n\nBest regards,\n[Your name]',ar:'تحديث مهني يفصل الأعمال المكتملة والجارية والمتبقية.'},
 {id:'follow-up',label:pair('متابعة طلب','Follow up'),subject:'Follow-up on [request]',body:'Hi [Name],\n\nI am following up on [request]. Could you please confirm the current status and the next steps?\n\nThank you.\nBest regards,\n[Your name]',ar:'متابعة الطلب وطلب تأكيد الحالة والخطوات التالية.'},
 {id:'meeting',label:pair('تنسيق اجتماع','Arrange a meeting'),subject:'Meeting request',body:'Hi [Name],\n\nCould we arrange a meeting to discuss [topic]? Please let me know a time that works for you.\n\nBest regards,\n[Your name]',ar:'طلب اجتماع وتأكيد الوقت المناسب.'},
 {id:'resolved',label:pair('تأكيد حل المشكلة','Confirm resolution'),subject:'Issue resolution update',body:'Hi [Name],\n\nThe issue with [system] has been resolved. We have verified [checks]. We will continue to monitor the system and let you know if the issue occurs again.\n\nThank you for your support.\nBest regards,\n[Your name]',ar:'قالب لتأكيد حل مشكلة بعد التحقق؛ لا تستخدمه قبل التحقق فعلياً.'},
 {id:'delay',label:pair('إبلاغ عن تأخير','Report a delay'),subject:'Update on [activity]',body:'Dear [Name],\n\nWe are currently waiting for [dependency], which may affect the planned completion date. We will provide an updated timeline once [condition] is confirmed.\n\nBest regards,\n[Your name]',ar:'إبلاغ عن اعتمادية وتأثير محتمل على الجدول دون اختلاق موعد.'}
];
export const writingTemplates=templateRows.map(x=>({id:x.id,label:x.label}));
export const templateById=new Map(templateRows.map(x=>[x.id,x]));
export const templateRouteId=(id:string)=>'writing-'+id;
export function templateIdFromRoute(id:unknown){return typeof id==='string'&&id.startsWith('writing-')&&templateById.has(id.slice(8))?id.slice(8):'';}
