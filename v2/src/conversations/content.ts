import {generalConversations} from './general-dialogues.ts';
import type {CEFR} from '../curriculum/catalog.ts';
export type Bilingual={en:string;ar:string};
export type ConversationLine=Bilingual&{speaker:0|1;options:string[];answer:number};
export type ConversationQuestion={kind:'choice'|'blank';prompt:string;options:string[];answer:number;explanation:Bilingual};
export type Conversation={id:string;level:CEFR;category:'daily'|'work';en:string;ar:string;speakers:[Bilingual,Bilingual];lines:ConversationLine[];vocabulary:Bilingual[];questions:ConversationQuestion[]};
export const conversationsV1:Conversation[]=[
  {
    "id": "coffee",
    "level": "A1",
    "category": "daily",
    "en": "Ordering coffee",
    "ar": "طلب القهوة",
    "speakers": [
      {
        "en": "Customer",
        "ar": "العميل"
      },
      {
        "en": "Barista",
        "ar": "عامل المقهى"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Hello. Can I have a small coffee, please?",
        "ar": "مرحباً. هل يمكنني الحصول على قهوة صغيرة من فضلك؟",
        "options": [
          "Hello. Can I have a small coffee, please?",
          "I need a train ticket.",
          "I am going to work."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Of course. Would you like milk?",
        "ar": "بالتأكيد. هل ترغب في الحليب؟",
        "options": [
          "Where is your hotel?",
          "Of course. Would you like milk?",
          "The shop is closed."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "Yes, please. How much is it?",
        "ar": "نعم، من فضلك. كم السعر؟",
        "options": [
          "I live near the airport.",
          "I have a meeting.",
          "Yes, please. How much is it?"
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "It is ten riyals.",
        "ar": "السعر عشرة ريالات.",
        "options": [
          "It is ten riyals.",
          "It is ten minutes away.",
          "I start at ten."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Here is my card.",
        "ar": "تفضل بطاقتي.",
        "options": [
          "Here is my passport.",
          "Here is my card.",
          "Where is the station?"
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "Thank you. Your coffee is ready.",
        "ar": "شكراً. قهوتك جاهزة.",
        "options": [
          "Your flight is delayed.",
          "Please call technical support.",
          "Thank you. Your coffee is ready."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "small",
        "ar": "صغير"
      },
      {
        "en": "How much?",
        "ar": "كم السعر؟"
      },
      {
        "en": "ready",
        "ar": "جاهز"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What does the customer order?",
        "options": [
          "A small coffee",
          "A train ticket",
          "A glass of water"
        ],
        "answer": 0,
        "explanation": {
          "ar": "طلب قهوة صغيرة.",
          "en": "The customer asks for a small coffee."
        }
      },
      {
        "kind": "blank",
        "prompt": "Can I ___ a small coffee, please?",
        "options": [
          "has",
          "have",
          "having"
        ],
        "answer": 1,
        "explanation": {
          "ar": "بعد can نستخدم الفعل الأساسي.",
          "en": "Use the base verb after can."
        }
      }
    ]
  },
  {
    "id": "first-day",
    "level": "A1",
    "category": "work",
    "en": "Meeting a new colleague",
    "ar": "التعارف مع زميل جديد",
    "speakers": [
      {
        "en": "New colleague",
        "ar": "الزميل الجديد"
      },
      {
        "en": "Technician",
        "ar": "الفني"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Hi. My name is Sam.",
        "ar": "مرحباً. اسمي سام.",
        "options": [
          "Hi. My name is Sam.",
          "The cable is broken.",
          "I need a receipt."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Nice to meet you, Sam. I am Alex.",
        "ar": "سعيد بلقائك يا سام. أنا أليكس.",
        "options": [
          "The bus is late.",
          "Nice to meet you, Sam. I am Alex.",
          "I have two tickets."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "Do you work here?",
        "ar": "هل تعمل هنا؟",
        "options": [
          "Is this your coffee?",
          "How much is the room?",
          "Do you work here?"
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "Yes. I work in technical support.",
        "ar": "نعم. أعمل في الدعم الفني.",
        "options": [
          "Yes. I work in technical support.",
          "No, this is my bag.",
          "The meeting is tomorrow."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Great. Where is the office?",
        "ar": "رائع. أين المكتب؟",
        "options": [
          "Can I pay in cash?",
          "Great. Where is the office?",
          "What time is your flight?"
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "It is next to the reception desk.",
        "ar": "إنه بجوار مكتب الاستقبال.",
        "options": [
          "It costs ten riyals.",
          "I live in another city.",
          "It is next to the reception desk."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "colleague",
        "ar": "زميل"
      },
      {
        "en": "technical support",
        "ar": "الدعم الفني"
      },
      {
        "en": "next to",
        "ar": "بجوار"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "Where is the office?",
        "options": [
          "At the airport",
          "Next to reception",
          "In another city"
        ],
        "answer": 1,
        "explanation": {
          "ar": "المكتب بجوار الاستقبال.",
          "en": "The office is next to reception."
        }
      },
      {
        "kind": "blank",
        "prompt": "I ___ in technical support.",
        "options": [
          "works",
          "working",
          "work"
        ],
        "answer": 2,
        "explanation": {
          "ar": "مع I نستخدم work.",
          "en": "Use work with I."
        }
      }
    ]
  },
  {
    "id": "hotel",
    "level": "A2",
    "category": "daily",
    "en": "Checking into a hotel",
    "ar": "تسجيل الدخول إلى الفندق",
    "speakers": [
      {
        "en": "Guest",
        "ar": "النزيل"
      },
      {
        "en": "Receptionist",
        "ar": "موظف الاستقبال"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Good evening. I have a reservation under Lee.",
        "ar": "مساء الخير. لدي حجز باسم لي.",
        "options": [
          "I have finished the report.",
          "I would like to cancel my card.",
          "Good evening. I have a reservation under Lee."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "Welcome. May I see your passport, please?",
        "ar": "أهلاً بك. هل يمكنني رؤية جواز سفرك من فضلك؟",
        "options": [
          "Welcome. May I see your passport, please?",
          "Could you repair the printer?",
          "The train leaves at six."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Certainly. Is breakfast included?",
        "ar": "بالتأكيد. هل الإفطار مشمول؟",
        "options": [
          "Can you send the logs?",
          "Certainly. Is breakfast included?",
          "I need to reset my password."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "Yes, breakfast is served from seven to ten.",
        "ar": "نعم، يقدم الإفطار من السابعة إلى العاشرة.",
        "options": [
          "Your appointment is next week.",
          "The network has failed.",
          "Yes, breakfast is served from seven to ten."
        ],
        "answer": 2
      },
      {
        "speaker": 0,
        "en": "What time is checkout tomorrow?",
        "ar": "متى موعد تسجيل الخروج غداً؟",
        "options": [
          "What time is checkout tomorrow?",
          "How long is the warranty?",
          "What is the server address?"
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Checkout is at noon. Here is your room key.",
        "ar": "تسجيل الخروج عند الظهر. تفضل مفتاح غرفتك.",
        "options": [
          "Your invoice is overdue.",
          "Checkout is at noon. Here is your room key.",
          "The station is closed."
        ],
        "answer": 1
      }
    ],
    "vocabulary": [
      {
        "en": "reservation",
        "ar": "حجز"
      },
      {
        "en": "included",
        "ar": "مشمول"
      },
      {
        "en": "checkout",
        "ar": "تسجيل المغادرة"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "When must the guest check out?",
        "options": [
          "At seven",
          "At ten",
          "At noon"
        ],
        "answer": 2,
        "explanation": {
          "ar": "المغادرة عند الظهر.",
          "en": "Checkout is at noon."
        }
      },
      {
        "kind": "blank",
        "prompt": "Is breakfast ___?",
        "options": [
          "included",
          "include",
          "including"
        ],
        "answer": 0,
        "explanation": {
          "ar": "نستخدم التصريف الثالث في المبني للمجهول.",
          "en": "Use the past participle in the passive."
        }
      }
    ]
  },
  {
    "id": "phone-support",
    "level": "A2",
    "category": "work",
    "en": "Calling the help desk",
    "ar": "الاتصال بمكتب الدعم",
    "speakers": [
      {
        "en": "Employee",
        "ar": "الموظف"
      },
      {
        "en": "Support agent",
        "ar": "موظف الدعم"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Hello. My computer will not start.",
        "ar": "مرحباً. حاسوبي لا يعمل عند التشغيل.",
        "options": [
          "I would like a window seat.",
          "Hello. My computer will not start.",
          "I need a hotel room."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "I can help. Is the power cable connected?",
        "ar": "يمكنني المساعدة. هل كابل الطاقة موصول؟",
        "options": [
          "Would you like breakfast?",
          "What is your departure time?",
          "I can help. Is the power cable connected?"
        ],
        "answer": 2
      },
      {
        "speaker": 0,
        "en": "Yes, but the screen is black.",
        "ar": "نعم، لكن الشاشة سوداء.",
        "options": [
          "Yes, but the screen is black.",
          "No, the coffee is cold.",
          "Yes, my room is ready."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Please hold the power button for ten seconds, then try again.",
        "ar": "اضغط مطولاً على زر الطاقة عشر ثوانٍ ثم حاول مجدداً.",
        "options": [
          "Please book another flight.",
          "Please hold the power button for ten seconds, then try again.",
          "Please sign the invoice tomorrow."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "It works now. Thank you for your help.",
        "ar": "إنه يعمل الآن. شكراً لمساعدتك.",
        "options": [
          "I missed my appointment.",
          "I have lost my luggage.",
          "It works now. Thank you for your help."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "You are welcome. Let us know if it happens again.",
        "ar": "على الرحب والسعة. أخبرنا إذا حدث ذلك مجدداً.",
        "options": [
          "You are welcome. Let us know if it happens again.",
          "Your table is outside.",
          "The price includes breakfast."
        ],
        "answer": 0
      }
    ],
    "vocabulary": [
      {
        "en": "power cable",
        "ar": "كابل الطاقة"
      },
      {
        "en": "hold",
        "ar": "يضغط مطولاً"
      },
      {
        "en": "happen again",
        "ar": "يحدث مجدداً"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What was the initial problem?",
        "options": [
          "The keyboard was missing",
          "The computer would not start",
          "The internet was slow"
        ],
        "answer": 1,
        "explanation": {
          "ar": "الحاسوب لم يبدأ التشغيل.",
          "en": "The computer would not start."
        }
      },
      {
        "kind": "blank",
        "prompt": "Please ___ again.",
        "options": [
          "tries",
          "tried",
          "try"
        ],
        "answer": 2,
        "explanation": {
          "ar": "الأمر يستخدم الفعل الأساسي.",
          "en": "An imperative uses the base verb."
        }
      }
    ]
  },
  {
    "id": "flight-change",
    "level": "B1",
    "category": "daily",
    "en": "Changing a flight booking",
    "ar": "تعديل حجز الرحلة",
    "speakers": [
      {
        "en": "Passenger",
        "ar": "المسافر"
      },
      {
        "en": "Airline agent",
        "ar": "موظف شركة الطيران"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "I need to change my flight because my plans have changed.",
        "ar": "أحتاج إلى تغيير رحلتي لأن خططي تغيرت.",
        "options": [
          "I need to replace a server component.",
          "I need to change my flight because my plans have changed.",
          "I want to order lunch."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "Certainly. When would you like to travel instead?",
        "ar": "بالتأكيد. متى ترغب في السفر بدلاً من ذلك؟",
        "options": [
          "Have you checked the system logs?",
          "Would you like another coffee?",
          "Certainly. When would you like to travel instead?"
        ],
        "answer": 2
      },
      {
        "speaker": 0,
        "en": "Is there a seat available on Friday morning?",
        "ar": "هل يوجد مقعد متاح صباح الجمعة؟",
        "options": [
          "Is there a seat available on Friday morning?",
          "Can you send me the project plan?",
          "Where did you buy the laptop?"
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Yes, but there is a change fee of fifty riyals.",
        "ar": "نعم، لكن هناك رسوم تعديل قدرها خمسون ريالاً.",
        "options": [
          "Yes, the meeting has been cancelled.",
          "Yes, but there is a change fee of fifty riyals.",
          "No, the technician is unavailable."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "That is fine. Could you confirm the new departure time?",
        "ar": "لا بأس. هل يمكنك تأكيد وقت المغادرة الجديد؟",
        "options": [
          "Please update the security policy.",
          "Could you check my blood pressure?",
          "That is fine. Could you confirm the new departure time?"
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "The flight leaves at nine. I will email your updated booking.",
        "ar": "تغادر الرحلة الساعة التاسعة. سأرسل حجزك المحدث بالبريد الإلكتروني.",
        "options": [
          "The flight leaves at nine. I will email your updated booking.",
          "Your computer is now operational.",
          "We will discuss the budget next week."
        ],
        "answer": 0
      }
    ],
    "vocabulary": [
      {
        "en": "change fee",
        "ar": "رسوم التعديل"
      },
      {
        "en": "available",
        "ar": "متاح"
      },
      {
        "en": "departure time",
        "ar": "وقت المغادرة"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "How much is the change fee?",
        "options": [
          "Nine riyals",
          "Fifteen riyals",
          "Fifty riyals"
        ],
        "answer": 2,
        "explanation": {
          "ar": "رسوم التعديل خمسون ريالاً.",
          "en": "The fee is fifty riyals."
        }
      },
      {
        "kind": "blank",
        "prompt": "My plans have ___.",
        "options": [
          "changed",
          "change",
          "changing"
        ],
        "answer": 0,
        "explanation": {
          "ar": "have يتبعها التصريف الثالث.",
          "en": "Use the past participle after have."
        }
      }
    ]
  },
  {
    "id": "remote-diagnosis",
    "level": "B1",
    "category": "work",
    "en": "Remote troubleshooting session",
    "ar": "جلسة تشخيص عن بُعد",
    "speakers": [
      {
        "en": "Technician",
        "ar": "الفني"
      },
      {
        "en": "Support engineer",
        "ar": "مهندس الدعم"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "We have an intermittent connection issue. Can you join a remote session?",
        "ar": "لدينا مشكلة اتصال متقطعة. هل يمكنك الانضمام إلى جلسة عن بُعد؟",
        "options": [
          "I need to change my room.",
          "We have an intermittent connection issue. Can you join a remote session?",
          "I would like to order a taxi."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "Yes. Could you describe when the issue occurs?",
        "ar": "نعم. هل يمكنك وصف متى تحدث المشكلة؟",
        "options": [
          "Would you like a receipt?",
          "When does your train arrive?",
          "Yes. Could you describe when the issue occurs?"
        ],
        "answer": 2
      },
      {
        "speaker": 0,
        "en": "It usually happens after the workstation restarts.",
        "ar": "تحدث عادة بعد إعادة تشغيل محطة العمل.",
        "options": [
          "It usually happens after the workstation restarts.",
          "The hotel includes breakfast.",
          "The meeting room is on the first floor."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "Please collect the logs and check the network settings.",
        "ar": "يرجى جمع السجلات والتحقق من إعدادات الشبكة.",
        "options": [
          "Please exchange your boarding pass.",
          "Please collect the logs and check the network settings.",
          "Please check out before noon."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "I have collected the logs. The issue still persists.",
        "ar": "جمعت السجلات. لا تزال المشكلة مستمرة.",
        "options": [
          "I have paid for the ticket.",
          "I have booked a hotel room.",
          "I have collected the logs. The issue still persists."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "Thanks. We will investigate the root cause together.",
        "ar": "شكراً. سنبحث السبب الجذري معاً.",
        "options": [
          "Thanks. We will investigate the root cause together.",
          "Your order will arrive tomorrow.",
          "Your flight is on time."
        ],
        "answer": 0
      }
    ],
    "vocabulary": [
      {
        "en": "intermittent",
        "ar": "متقطع"
      },
      {
        "en": "logs",
        "ar": "سجلات النظام"
      },
      {
        "en": "root cause",
        "ar": "السبب الجذري"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "When does the connection issue usually occur?",
        "options": [
          "Before lunch",
          "After a workstation restart",
          "During the flight"
        ],
        "answer": 1,
        "explanation": {
          "ar": "تحدث بعد إعادة التشغيل.",
          "en": "It occurs after a restart."
        }
      },
      {
        "kind": "blank",
        "prompt": "The issue still ___.",
        "options": [
          "persist",
          "persisting",
          "persists"
        ],
        "answer": 2,
        "explanation": {
          "ar": "issue مفرد؛ نضيف s.",
          "en": "The singular subject takes persists."
        }
      }
    ]
  },
  {
    "id": "refund",
    "level": "B2",
    "category": "daily",
    "en": "Resolving a refund dispute",
    "ar": "معالجة خلاف بشأن الاسترداد",
    "speakers": [
      {
        "en": "Customer",
        "ar": "العميل"
      },
      {
        "en": "Service representative",
        "ar": "ممثل الخدمة"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "I requested a refund two weeks ago, but I have not received it yet.",
        "ar": "طلبت استرداد المبلغ قبل أسبوعين لكنني لم أستلمه بعد.",
        "options": [
          "I requested a refund two weeks ago, but I have not received it yet.",
          "I have already received the full refund.",
          "I am looking for a new restaurant."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "I understand your concern. Could you provide the transaction reference?",
        "ar": "أتفهم قلقك. هل يمكنك تزويدي بمرجع العملية؟",
        "options": [
          "Could you recommend a holiday destination?",
          "I understand your concern. Could you provide the transaction reference?",
          "Would you like to order another item?"
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "Here it is. I was told the refund would take five business days.",
        "ar": "تفضل. أُبلغت أن الاسترداد سيستغرق خمسة أيام عمل.",
        "options": [
          "Here is the meeting agenda.",
          "I was told the flight would leave early.",
          "Here it is. I was told the refund would take five business days."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "I can see that the request was approved, but the payment is pending.",
        "ar": "أرى أن الطلب تمت الموافقة عليه، لكن الدفع معلق.",
        "options": [
          "I can see that the request was approved, but the payment is pending.",
          "Your package has already arrived at your home.",
          "Your account has no recent transactions."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Could you escalate this and confirm when I should expect the payment?",
        "ar": "هل يمكنك تصعيد الطلب وتأكيد متى أتوقع استلام المبلغ؟",
        "options": [
          "Could you reserve a table for tonight?",
          "Could you escalate this and confirm when I should expect the payment?",
          "Please cancel the approved refund."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "I will refer it to our finance team and update you by tomorrow.",
        "ar": "سأحيله إلى فريق المالية وأوافيك بالتحديث غداً.",
        "options": [
          "I will book a flight for next month.",
          "The store opens at eight.",
          "I will refer it to our finance team and update you by tomorrow."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "transaction reference",
        "ar": "مرجع العملية"
      },
      {
        "en": "pending",
        "ar": "معلق"
      },
      {
        "en": "escalate",
        "ar": "يصعّد"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What is the current status of the refund?",
        "options": [
          "Rejected",
          "Received by the customer",
          "Approved, but payment pending"
        ],
        "answer": 2,
        "explanation": {
          "ar": "الطلب معتمد والدفع معلق.",
          "en": "The request is approved, but payment is pending."
        }
      },
      {
        "kind": "blank",
        "prompt": "I was told the refund ___ take five days.",
        "options": [
          "would",
          "will have",
          "does"
        ],
        "answer": 0,
        "explanation": {
          "ar": "would هي الصيغة المنقولة من will هنا.",
          "en": "Would is the backshifted form of will here."
        }
      }
    ]
  },
  {
    "id": "project-meeting",
    "level": "B2",
    "category": "work",
    "en": "Project status and dependencies",
    "ar": "اجتماع حالة المشروع والاعتماديات",
    "speakers": [
      {
        "en": "Project lead",
        "ar": "قائد المشروع"
      },
      {
        "en": "Technical specialist",
        "ar": "الأخصائي الفني"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Could you walk us through the outstanding activities before deployment?",
        "ar": "هل يمكنك توضيح الأنشطة المتبقية قبل النشر؟",
        "options": [
          "Could you walk us through the outstanding activities before deployment?",
          "Could you book my return flight?",
          "Can you recommend a restaurant?"
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "The installation is complete, but we still need an administrator account.",
        "ar": "اكتمل التثبيت، لكننا لا نزال بحاجة إلى حساب مسؤول.",
        "options": [
          "All activities are complete and there are no dependencies.",
          "The installation is complete, but we still need an administrator account.",
          "The hotel has confirmed the reservation."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "How will this dependency affect our target date?",
        "ar": "كيف سيؤثر هذا المتطلب الذي نعتمد عليه في الموعد المستهدف؟",
        "options": [
          "How much does a train ticket cost?",
          "Is breakfast included in the room rate?",
          "How will this dependency affect our target date?"
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "If access is granted today, we can complete the integration by Thursday.",
        "ar": "إذا مُنحت الصلاحية اليوم، يمكننا إكمال التكامل بحلول الخميس.",
        "options": [
          "If access is granted today, we can complete the integration by Thursday.",
          "We cancelled the integration permanently.",
          "The flight departs at noon."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Please document the blocker and coordinate with the account owner.",
        "ar": "يرجى توثيق العائق والتنسيق مع مالك الحساب.",
        "options": [
          "Please change the hotel reservation.",
          "Please document the blocker and coordinate with the account owner.",
          "Please order two meals."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "Understood. I will share an updated timeline after the meeting.",
        "ar": "مفهوم. سأشارك جدولاً زمنياً محدثاً بعد الاجتماع.",
        "options": [
          "I will collect my luggage after the flight.",
          "The refund was processed yesterday.",
          "Understood. I will share an updated timeline after the meeting."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "outstanding activities",
        "ar": "الأنشطة المتبقية"
      },
      {
        "en": "dependency",
        "ar": "اعتمادية"
      },
      {
        "en": "blocker",
        "ar": "عائق"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What is preventing the integration?",
        "options": [
          "A missing administrator account",
          "A cancelled project",
          "A missing printer cable"
        ],
        "answer": 0,
        "explanation": {
          "ar": "حساب المسؤول هو الاعتمادية المتبقية.",
          "en": "The administrator account is the remaining dependency."
        }
      },
      {
        "kind": "blank",
        "prompt": "If access is ___ today, we can proceed.",
        "options": [
          "grant",
          "granted",
          "granting"
        ],
        "answer": 1,
        "explanation": {
          "ar": "المبني للمجهول: is + التصريف الثالث.",
          "en": "Passive form: is + past participle."
        }
      }
    ]
  },
  {
    "id": "service-negotiation",
    "level": "C1",
    "category": "daily",
    "en": "Negotiating a service contract",
    "ar": "التفاوض على عقد خدمة",
    "speakers": [
      {
        "en": "Customer",
        "ar": "العميل"
      },
      {
        "en": "Service provider",
        "ar": "مقدم الخدمة"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "Before committing, I would like to clarify what the advertised rate actually covers.",
        "ar": "قبل الالتزام، أود توضيح ما يشمله السعر المعلن فعلياً.",
        "options": [
          "I accept the contract without reading it.",
          "Before committing, I would like to clarify what the advertised rate actually covers.",
          "I am not interested in the terms at all."
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "The rate includes routine maintenance, but emergency visits incur an additional charge.",
        "ar": "يشمل السعر الصيانة الدورية، لكن زيارات الطوارئ تترتب عليها رسوم إضافية.",
        "options": [
          "The rate includes every emergency visit at no cost.",
          "We have not established any service terms.",
          "The rate includes routine maintenance, but emergency visits incur an additional charge."
        ],
        "answer": 2
      },
      {
        "speaker": 0,
        "en": "That distinction is significant. Would you consider a fixed annual fee instead?",
        "ar": "هذا التمييز مهم. هل يمكنكم النظر في رسوم سنوية ثابتة بدلاً من ذلك؟",
        "options": [
          "That distinction is significant. Would you consider a fixed annual fee instead?",
          "Could you send me the flight schedule?",
          "I would prefer an unlimited variable charge."
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "We could offer that, provided the number of emergency visits is capped.",
        "ar": "يمكننا تقديم ذلك بشرط تحديد حد أقصى لزيارات الطوارئ.",
        "options": [
          "The number of visits cannot be specified under any circumstances.",
          "We could offer that, provided the number of emergency visits is capped.",
          "The product is not available in this city."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "That seems reasonable, insofar as the cap reflects our actual usage.",
        "ar": "يبدو ذلك معقولاً ما دام الحد يعكس استخدامنا الفعلي.",
        "options": [
          "I disagree with every condition regardless of the cap.",
          "I will pay for a different service today.",
          "That seems reasonable, insofar as the cap reflects our actual usage."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "I will revise the proposal to make the terms explicit before you sign.",
        "ar": "سأراجع العرض لتوضيح الشروط صراحةً قبل توقيعك.",
        "options": [
          "I will revise the proposal to make the terms explicit before you sign.",
          "Please sign the unchanged contract immediately.",
          "We have no intention of revising the proposal."
        ],
        "answer": 0
      }
    ],
    "vocabulary": [
      {
        "en": "incur",
        "ar": "يتحمل تكلفة"
      },
      {
        "en": "provided",
        "ar": "بشرط"
      },
      {
        "en": "cap",
        "ar": "حد أقصى"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What condition accompanies the fixed annual fee?",
        "options": [
          "A cap on emergency visits",
          "No maintenance coverage",
          "Immediate payment without a contract"
        ],
        "answer": 0,
        "explanation": {
          "ar": "العرض مشروط بحد أقصى لزيارات الطوارئ.",
          "en": "The fee is conditional on a cap on emergency visits."
        }
      },
      {
        "kind": "blank",
        "prompt": "We could offer that, ___ the number of visits is capped.",
        "options": [
          "despite",
          "provided",
          "although"
        ],
        "answer": 1,
        "explanation": {
          "ar": "provided تعني بشرط أن.",
          "en": "Provided introduces a condition."
        }
      }
    ]
  },
  {
    "id": "incident-review",
    "level": "C1",
    "category": "work",
    "en": "Post-incident review and mitigation",
    "ar": "مراجعة الحادث والحد من المخاطر",
    "speakers": [
      {
        "en": "Review lead",
        "ar": "قائد المراجعة"
      },
      {
        "en": "Engineer",
        "ar": "المهندس"
      }
    ],
    "lines": [
      {
        "speaker": 0,
        "en": "What evidence substantiates the proposed root cause, rather than merely correlating with the outage?",
        "ar": "ما الأدلة التي تدعم السبب الجذري المقترح، بدلاً من مجرد ارتباطها بالانقطاع؟",
        "options": [
          "What evidence substantiates the proposed root cause, rather than merely correlating with the outage?",
          "Can we assume the first explanation is always correct?",
          "Could you reserve a hotel room?"
        ],
        "answer": 0
      },
      {
        "speaker": 1,
        "en": "We reproduced the failure under controlled conditions, albeit with a smaller workload.",
        "ar": "أعدنا إحداث العطل في ظروف مضبوطة، وإن كان بحمل عمل أقل.",
        "options": [
          "We did not test the failure at all.",
          "We reproduced the failure under controlled conditions, albeit with a smaller workload.",
          "The payment is pending at reception."
        ],
        "answer": 1
      },
      {
        "speaker": 0,
        "en": "That is useful, but we should acknowledge the limitations of the reproduction.",
        "ar": "هذا مفيد، لكن ينبغي الإقرار بحدود إعادة إحداث العطل.",
        "options": [
          "The results prove every possible scenario without exception.",
          "There is no need to document any limitation.",
          "That is useful, but we should acknowledge the limitations of the reproduction."
        ],
        "answer": 2
      },
      {
        "speaker": 1,
        "en": "Agreed. We propose a phased rollout, contingent on successful validation at peak load.",
        "ar": "متفقون. نقترح نشراً مرحلياً مشروطاً بنجاح التحقق عند ذروة الحمل.",
        "options": [
          "Agreed. We propose a phased rollout, contingent on successful validation at peak load.",
          "We recommend immediate unrestricted deployment without tests.",
          "We will abandon the project without evaluating alternatives."
        ],
        "answer": 0
      },
      {
        "speaker": 0,
        "en": "Please outline the trade-offs and the criteria for rolling back the change.",
        "ar": "يرجى توضيح المفاضلات ومعايير التراجع عن التغيير.",
        "options": [
          "Please ignore any potential risks.",
          "Please outline the trade-offs and the criteria for rolling back the change.",
          "Can you confirm the hotel checkout time?"
        ],
        "answer": 1
      },
      {
        "speaker": 1,
        "en": "We will document those criteria and seek approval before proceeding.",
        "ar": "سنوثق تلك المعايير ونطلب الموافقة قبل المتابعة.",
        "options": [
          "We will deploy first and write the criteria later.",
          "We will not seek approval or record the decision.",
          "We will document those criteria and seek approval before proceeding."
        ],
        "answer": 2
      }
    ],
    "vocabulary": [
      {
        "en": "substantiate",
        "ar": "يدعم بالأدلة"
      },
      {
        "en": "phased rollout",
        "ar": "نشر مرحلي"
      },
      {
        "en": "contingent on",
        "ar": "مشروط بـ"
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "prompt": "What must happen before the phased rollout?",
        "options": [
          "The workload must be permanently reduced",
          "The team must ignore the limitations",
          "Validation at peak load must succeed"
        ],
        "answer": 2,
        "explanation": {
          "ar": "النشر مشروط بنجاح التحقق عند ذروة الحمل.",
          "en": "Rollout is contingent on validation at peak load."
        }
      },
      {
        "kind": "blank",
        "prompt": "The rollout is contingent ___ successful validation.",
        "options": [
          "on",
          "at",
          "for"
        ],
        "answer": 0,
        "explanation": {
          "ar": "التعبير الصحيح contingent on.",
          "en": "The fixed expression is contingent on."
        }
      }
    ]
  }
];
export const conversations:Conversation[]=[...conversationsV1,...generalConversations];
export const conversationById=new Map(conversations.map(c=>[c.id,c]));
export function roleLines(id:string,role:0|1){return conversationById.get(id)?.lines.filter(l=>l.speaker===role)??[];}
