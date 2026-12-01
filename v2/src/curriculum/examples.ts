import {entries} from '../data.ts';
export type Example={en:string;ar:string};
// Curated examples; remaining entries use the original bilingual study card.
export const examples:Partial<Record<number,Example[]>>={
0:[{en:'Please check the connection.',ar:'يرجى فحص الاتصال.'},{en:'I will check the settings.',ar:'سأفحص الإعدادات.'}],
1:[{en:'Can you find the file?',ar:'هل يمكنك العثور على الملف؟'},{en:'We need to find the cause.',ar:'نحتاج إلى إيجاد السبب.'}],
2:[{en:'I can fix the problem.',ar:'يمكنني إصلاح المشكلة.'},{en:'Please fix the device.',ar:'يرجى إصلاح الجهاز.'}],
3:[{en:'We need to solve this problem.',ar:'نحتاج إلى حل هذه المشكلة.'},{en:'This should solve the issue.',ar:'من المفترض أن يحل هذا المشكلة.'}],
4:[{en:'We have resolved the issue.',ar:'لقد عالجنا المشكلة.'},{en:'How can we resolve this error?',ar:'كيف يمكننا معالجة هذا الخطأ؟'}],
50:[{en:'We are facing an issue.',ar:'نواجه مشكلة.'},{en:'The issue still persists.',ar:'لا تزال المشكلة مستمرة.'}],
57:[{en:'We identified the root cause.',ar:'حددنا السبب الجذري.'},{en:'Please investigate the root cause.',ar:'يرجى التحري عن السبب الجذري.'}],
60:[{en:'We found a temporary workaround.',ar:'وجدنا حلاً مؤقتاً.'},{en:'This workaround allows us to continue working.',ar:'يتيح لنا هذا الحل المؤقت مواصلة العمل.'}],
180:[{en:'The network is available.',ar:'الشبكة متاحة.'},{en:'Please check the network settings.',ar:'يرجى فحص إعدادات الشبكة.'}],
189:[{en:'You need permission to access this folder.',ar:'تحتاج إلى صلاحية للوصول إلى هذا المجلد.'},{en:'The administrator granted permission.',ar:'منح المسؤول الصلاحية.'}],
220:[{en:'The task is complete.',ar:'اكتملت المهمة.'},{en:'I will start the next task.',ar:'سأبدأ المهمة التالية.'}],
232:[{en:'Please confirm the schedule.',ar:'يرجى تأكيد الجدول الزمني.'},{en:'We are ahead of schedule.',ar:'نحن متقدمون على الجدول الزمني.'}],
250:[{en:'Kindly confirm your availability.',ar:'يرجى تأكيد توافرك.'},{en:'Kindly review the attached file.',ar:'يرجى مراجعة الملف المرفق.'}],
288:[{en:'I will follow up tomorrow.',ar:'سأتابع غداً.'},{en:'Please follow up with the team.',ar:'يرجى المتابعة مع الفريق.'}],
300:[{en:'We stopped because the service failed.',ar:'توقفنا لأن الخدمة تعطلت.'},{en:'I stayed because we needed support.',ar:'بقيت لأننا احتجنا إلى الدعم.'}],
303:[{en:'The installation succeeded. However, the error remains.',ar:'نجح التثبيت، لكن الخطأ لا يزال موجوداً.'},{en:'The device works. However, it is slow.',ar:'الجهاز يعمل، لكنه بطيء.'}],
330:[{en:'We added a new feature.',ar:'أضفنا ميزة جديدة.'},{en:'This feature improves the workflow.',ar:'تحسن هذه الميزة سير العمل.'}],
332:[{en:'I found a bug in the application.',ar:'وجدت خطأ برمجياً في التطبيق.'},{en:'The developer fixed the bug.',ar:'أصلح المطور الخطأ البرمجي.'}],
371:[{en:'I have a reservation.',ar:'لدي حجز.'},{en:'Can I change my reservation?',ar:'هل يمكنني تغيير حجزي؟'}],
378:[{en:'I would like a refund.',ar:'أرغب في استرداد المبلغ.'},{en:'When will I receive my refund?',ar:'متى سأستلم المبلغ المسترد؟'}],
400:[{en:'We are facing an issue with the connection.',ar:'نواجه مشكلة في الاتصال.'},{en:'We are facing an issue with the application.',ar:'نواجه مشكلة في التطبيق.'}],
421:[{en:'We need your urgent support with this error.',ar:'نحتاج إلى دعمك العاجل بشأن هذا الخطأ.'},{en:'We need your urgent support today.',ar:'نحتاج إلى دعمك العاجل اليوم.'}]
};
Object.assign(examples,{
  "5": [
    {
      "en": "We face this problem every day.",
      "ar": "نواجه هذه المشكلة يومياً."
    },
    {
      "en": "They face several challenges.",
      "ar": "يواجهون عدة تحديات."
    }
  ],
  "6": [
    {
      "en": "Try restarting the device.",
      "ar": "حاول إعادة تشغيل الجهاز."
    },
    {
      "en": "I will try again tomorrow.",
      "ar": "سأحاول مجدداً غداً."
    }
  ],
  "7": [
    {
      "en": "We need more time.",
      "ar": "نحتاج إلى مزيد من الوقت."
    },
    {
      "en": "I need your help.",
      "ar": "أحتاج إلى مساعدتك."
    }
  ],
  "8": [
    {
      "en": "Please change the password.",
      "ar": "يرجى تغيير كلمة المرور."
    },
    {
      "en": "We changed the settings.",
      "ar": "غيرنا الإعدادات."
    }
  ],
  "9": [
    {
      "en": "Update the application first.",
      "ar": "حدّث التطبيق أولاً."
    },
    {
      "en": "I will update the report.",
      "ar": "سأحدّث التقرير."
    }
  ],
  "10": [
    {
      "en": "Install the new driver.",
      "ar": "ثبّت برنامج التشغيل الجديد."
    },
    {
      "en": "We need to install the software.",
      "ar": "نحتاج إلى تثبيت البرنامج."
    }
  ],
  "11": [
    {
      "en": "Remove the old file.",
      "ar": "أزل الملف القديم."
    },
    {
      "en": "Please remove the cover.",
      "ar": "يرجى إزالة الغطاء."
    }
  ],
  "12": [
    {
      "en": "Replace the damaged cable.",
      "ar": "استبدل الكابل التالف."
    },
    {
      "en": "We will replace the component.",
      "ar": "سنستبدل المكون."
    }
  ],
  "13": [
    {
      "en": "Connect the cable to the server.",
      "ar": "صل الكابل بالخادم."
    },
    {
      "en": "I cannot connect to the network.",
      "ar": "لا أستطيع الاتصال بالشبكة."
    }
  ],
  "14": [
    {
      "en": "Disconnect the network cable.",
      "ar": "افصل كابل الشبكة."
    },
    {
      "en": "Please disconnect the device.",
      "ar": "يرجى فصل الجهاز."
    }
  ],
  "15": [
    {
      "en": "Restart the workstation.",
      "ar": "أعد تشغيل محطة العمل."
    },
    {
      "en": "The application may restart automatically.",
      "ar": "قد يعيد التطبيق التشغيل تلقائياً."
    }
  ],
  "16": [
    {
      "en": "Start the service manually.",
      "ar": "شغّل الخدمة يدوياً."
    },
    {
      "en": "We can start the meeting now.",
      "ar": "يمكننا بدء الاجتماع الآن."
    }
  ],
  "17": [
    {
      "en": "Stop the service first.",
      "ar": "أوقف الخدمة أولاً."
    },
    {
      "en": "The device may stop working.",
      "ar": "قد يتوقف الجهاز عن العمل."
    }
  ],
  "18": [
    {
      "en": "Run the command as administrator.",
      "ar": "نفّذ الأمر بصلاحيات المسؤول."
    },
    {
      "en": "We need to run another test.",
      "ar": "نحتاج إلى إجراء اختبار آخر."
    }
  ],
  "19": [
    {
      "en": "Complete the remaining tasks.",
      "ar": "أكمل المهام المتبقية."
    },
    {
      "en": "I will complete the report today.",
      "ar": "سأكمل التقرير اليوم."
    }
  ],
  "20": [
    {
      "en": "Please confirm the date.",
      "ar": "يرجى تأكيد التاريخ."
    },
    {
      "en": "Can you confirm that it works?",
      "ar": "هل يمكنك تأكيد أنه يعمل؟"
    }
  ],
  "21": [
    {
      "en": "Please provide the logs.",
      "ar": "يرجى توفير السجلات."
    },
    {
      "en": "We can provide technical support.",
      "ar": "يمكننا تقديم الدعم الفني."
    }
  ],
  "22": [
    {
      "en": "Did you receive my email?",
      "ar": "هل استلمت بريدي الإلكتروني؟"
    },
    {
      "en": "We expect to receive the files today.",
      "ar": "نتوقع استلام الملفات اليوم."
    }
  ],
  "23": [
    {
      "en": "Send me the screenshot.",
      "ar": "أرسل لي لقطة الشاشة."
    },
    {
      "en": "I will send the report tomorrow.",
      "ar": "سأرسل التقرير غداً."
    }
  ],
  "24": [
    {
      "en": "Please share the link.",
      "ar": "يرجى مشاركة الرابط."
    },
    {
      "en": "We can share the results with the team.",
      "ar": "يمكننا مشاركة النتائج مع الفريق."
    }
  ],
  "25": [
    {
      "en": "Could you explain the error?",
      "ar": "هل يمكنك شرح الخطأ؟"
    },
    {
      "en": "Let me explain what happened.",
      "ar": "دعني أشرح ما حدث."
    }
  ],
  "26": [
    {
      "en": "I understand your concern.",
      "ar": "أتفهم قلقك."
    },
    {
      "en": "Do you understand the instructions?",
      "ar": "هل تفهم التعليمات؟"
    }
  ],
  "27": [
    {
      "en": "I know the answer.",
      "ar": "أعرف الإجابة."
    },
    {
      "en": "Do you know the cause?",
      "ar": "هل تعرف السبب؟"
    }
  ],
  "28": [
    {
      "en": "We expect a response today.",
      "ar": "نتوقع رداً اليوم."
    },
    {
      "en": "I expect the test to succeed.",
      "ar": "أتوقع نجاح الاختبار."
    }
  ],
  "29": [
    {
      "en": "Please wait a few minutes.",
      "ar": "يرجى الانتظار بضع دقائق."
    },
    {
      "en": "We must wait for approval.",
      "ar": "يجب أن ننتظر الموافقة."
    }
  ],
  "30": [
    {
      "en": "We can continue working.",
      "ar": "يمكننا مواصلة العمل."
    },
    {
      "en": "Please continue with the test.",
      "ar": "يرجى متابعة الاختبار."
    }
  ],
  "31": [
    {
      "en": "We are ready to proceed.",
      "ar": "نحن جاهزون للمتابعة."
    },
    {
      "en": "Can we proceed with the installation?",
      "ar": "هل يمكننا مباشرة التثبيت؟"
    }
  ],
  "32": [
    {
      "en": "Errors may occur during startup.",
      "ar": "قد تحدث أخطاء أثناء بدء التشغيل."
    },
    {
      "en": "When did the issue occur?",
      "ar": "متى حدثت المشكلة؟"
    }
  ],
  "33": [
    {
      "en": "The message may appear again.",
      "ar": "قد تظهر الرسالة مجدداً."
    },
    {
      "en": "An error will appear on the screen.",
      "ar": "سيظهر خطأ على الشاشة."
    }
  ],
  "34": [
    {
      "en": "The error may disappear after a restart.",
      "ar": "قد يختفي الخطأ بعد إعادة التشغيل."
    },
    {
      "en": "The files should not disappear.",
      "ar": "ينبغي ألا تختفي الملفات."
    }
  ],
  "35": [
    {
      "en": "Allow access to the folder.",
      "ar": "اسمح بالوصول إلى المجلد."
    },
    {
      "en": "This setting will allow remote access.",
      "ar": "سيسمح هذا الإعداد بالوصول عن بُعد."
    }
  ],
  "36": [
    {
      "en": "We need to prevent data loss.",
      "ar": "نحتاج إلى منع فقدان البيانات."
    },
    {
      "en": "Regular maintenance can prevent failures.",
      "ar": "يمكن للصيانة الدورية منع الأعطال."
    }
  ],
  "37": [
    {
      "en": "Ensure that the cable is connected.",
      "ar": "تأكد من توصيل الكابل."
    },
    {
      "en": "We must ensure data security.",
      "ar": "يجب أن نضمن أمن البيانات."
    }
  ],
  "38": [
    {
      "en": "Some tasks require approval.",
      "ar": "تتطلب بعض المهام موافقة."
    },
    {
      "en": "This installation may require a restart.",
      "ar": "قد يتطلب هذا التثبيت إعادة تشغيل."
    }
  ],
  "39": [
    {
      "en": "Follow the instructions carefully.",
      "ar": "اتبع التعليمات بعناية."
    },
    {
      "en": "Please follow the procedure.",
      "ar": "يرجى اتباع الإجراء."
    }
  ],
  "40": [
    {
      "en": "Perform a connectivity test.",
      "ar": "أجرِ اختبار اتصال."
    },
    {
      "en": "We will perform regular maintenance.",
      "ar": "سنجري صيانة دورية."
    }
  ],
  "41": [
    {
      "en": "Identify the affected device.",
      "ar": "حدد الجهاز المتأثر."
    },
    {
      "en": "We need to identify the cause.",
      "ar": "نحتاج إلى تحديد السبب."
    }
  ],
  "42": [
    {
      "en": "Investigate the reported issue.",
      "ar": "تحرَّ عن المشكلة المبلغ عنها."
    },
    {
      "en": "The team will investigate the failure.",
      "ar": "سيتحرى الفريق عن سبب العطل."
    }
  ],
  "43": [
    {
      "en": "Verify the connection.",
      "ar": "تحقق من الاتصال."
    },
    {
      "en": "Please verify the account details.",
      "ar": "يرجى التحقق من بيانات الحساب."
    }
  ],
  "44": [
    {
      "en": "Review the attached document.",
      "ar": "راجع المستند المرفق."
    },
    {
      "en": "We will review the results.",
      "ar": "سنراجع النتائج."
    }
  ],
  "45": [
    {
      "en": "Test the application again.",
      "ar": "اختبر التطبيق مجدداً."
    },
    {
      "en": "We need to test the connection.",
      "ar": "نحتاج إلى اختبار الاتصال."
    }
  ],
  "46": [
    {
      "en": "Enable the service.",
      "ar": "فعّل الخدمة."
    },
    {
      "en": "Please enable this option.",
      "ar": "يرجى تفعيل هذا الخيار."
    }
  ],
  "47": [
    {
      "en": "Disable the unused feature.",
      "ar": "عطّل الميزة غير المستخدمة."
    },
    {
      "en": "Do not disable the firewall.",
      "ar": "لا تعطّل جدار الحماية."
    }
  ],
  "48": [
    {
      "en": "Restore the backup.",
      "ar": "استعد النسخة الاحتياطية."
    },
    {
      "en": "We need to restore the system.",
      "ar": "نحتاج إلى استعادة النظام."
    }
  ],
  "49": [
    {
      "en": "Request administrator access.",
      "ar": "اطلب صلاحيات المسؤول."
    },
    {
      "en": "I will request approval.",
      "ar": "سأطلب الموافقة."
    }
  ]
});
export function studyEntry(id:number){const entry=entries.find(e=>e.id===id);return entry?{...entry,examples:examples[id]??[]}:undefined;}
export function resumeIndex(ids:number[],value:unknown){return typeof value==='number'&&Number.isInteger(value)&&value>=0&&value<ids.length?value:0;}
