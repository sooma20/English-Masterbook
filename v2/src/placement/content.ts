import type {CEFR} from '../curriculum/catalog.ts';
export const skills=['vocabulary','grammar','reading','listening','communication'] as const;
export type Skill=typeof skills[number];
export const skillNames:Record<Skill,[string,string]>={vocabulary:['المفردات','Vocabulary'],grammar:['القواعد','Grammar'],reading:['القراءة','Reading'],listening:['الاستماع','Listening'],communication:['التواصل','Communication']};
export type PlacementQuestion={id:string;level:CEFR;skill:Skill;prompt:string;options:string[];answer:number;passage?:string;audio?:string};
// Immutable v1 and v2 banks. New sessions use v2; v1 replay is unchanged.
export const questionsV1:PlacementQuestion[]=[
  {
    "id": "a1-vocabulary-1",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "Which word means a place where you buy things?",
    "options": [
      "Station",
      "Shop",
      "Office"
    ],
    "answer": 1
  },
  {
    "id": "a1-vocabulary-2",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "Choose the meaning of 'tomorrow'.",
    "options": [
      "The day after today",
      "The day before today",
      "This morning"
    ],
    "answer": 0
  },
  {
    "id": "a1-vocabulary-3",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "Which word means to give money for something?",
    "options": [
      "Meet",
      "Bring",
      "Pay"
    ],
    "answer": 2
  },
  {
    "id": "a1-vocabulary-4",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "What do you drink when you are thirsty?",
    "options": [
      "Bread",
      "Water",
      "Ticket"
    ],
    "answer": 1
  },
  {
    "id": "a1-vocabulary-5",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "A person who works with you is your ___.",
    "options": [
      "Colleague",
      "Luggage",
      "Address"
    ],
    "answer": 0
  },
  {
    "id": "a1-grammar-1",
    "level": "A1",
    "skill": "grammar",
    "prompt": "I ___ a technician.",
    "options": [
      "am",
      "is",
      "are"
    ],
    "answer": 0
  },
  {
    "id": "a1-grammar-2",
    "level": "A1",
    "skill": "grammar",
    "prompt": "She ___ English every day.",
    "options": [
      "study",
      "studying",
      "studies"
    ],
    "answer": 2
  },
  {
    "id": "a1-grammar-3",
    "level": "A1",
    "skill": "grammar",
    "prompt": "He has ___ umbrella.",
    "options": [
      "a",
      "an",
      "theirs"
    ],
    "answer": 1
  },
  {
    "id": "a1-grammar-4",
    "level": "A1",
    "skill": "grammar",
    "prompt": "Please call ___. (I)",
    "options": [
      "me",
      "I",
      "my"
    ],
    "answer": 0
  },
  {
    "id": "a1-grammar-5",
    "level": "A1",
    "skill": "grammar",
    "prompt": "___ they ready?",
    "options": [
      "Is",
      "Am",
      "Are"
    ],
    "answer": 2
  },
  {
    "id": "a1-reading-1",
    "level": "A1",
    "skill": "reading",
    "prompt": "What time does the shop close?",
    "options": [
      "Nine in the morning",
      "Eight at night",
      "Six in the evening"
    ],
    "answer": 2,
    "passage": "The shop opens at nine in the morning and closes at six in the evening."
  },
  {
    "id": "a1-reading-2",
    "level": "A1",
    "skill": "reading",
    "prompt": "Where is Lina going?",
    "options": [
      "To the office",
      "To the station",
      "To the hospital"
    ],
    "answer": 1,
    "passage": "Lina has a train ticket. She is going to the station with her brother."
  },
  {
    "id": "a1-reading-3",
    "level": "A1",
    "skill": "reading",
    "prompt": "What does Omar need?",
    "options": [
      "A new bag",
      "A new phone",
      "A new ticket"
    ],
    "answer": 0,
    "passage": "Omar's bag is old. He wants to buy a new one before his trip."
  },
  {
    "id": "a1-listening-1",
    "level": "A1",
    "skill": "listening",
    "prompt": "What does the speaker want?",
    "options": [
      "A cup of tea",
      "A small coffee",
      "A glass of water"
    ],
    "answer": 2,
    "audio": "Can I have a glass of water, please?"
  },
  {
    "id": "a1-listening-2",
    "level": "A1",
    "skill": "listening",
    "prompt": "When is the meeting?",
    "options": [
      "At two",
      "At ten",
      "At six"
    ],
    "answer": 1,
    "audio": "The meeting is at ten this morning."
  },
  {
    "id": "a1-listening-3",
    "level": "A1",
    "skill": "listening",
    "prompt": "Where is the office?",
    "options": [
      "Next to the reception desk",
      "Behind the hotel",
      "Across from the shop"
    ],
    "answer": 0,
    "audio": "The office is next to the reception desk."
  },
  {
    "id": "a1-communication-1",
    "level": "A1",
    "skill": "communication",
    "prompt": "Someone says: 'Nice to meet you.' What is a suitable reply?",
    "options": [
      "It is ten riyals.",
      "I am at home.",
      "Nice to meet you, too."
    ],
    "answer": 2
  },
  {
    "id": "a1-communication-2",
    "level": "A1",
    "skill": "communication",
    "prompt": "You want to ask the price of a bag.",
    "options": [
      "Where is my bag?",
      "How much is this bag?",
      "Who has a bag?"
    ],
    "answer": 1
  },
  {
    "id": "a1-communication-3",
    "level": "A1",
    "skill": "communication",
    "prompt": "You did not hear the last word.",
    "options": [
      "Could you repeat that, please?",
      "Here is my card.",
      "I work tomorrow."
    ],
    "answer": 0
  },
  {
    "id": "a1-communication-4",
    "level": "A1",
    "skill": "communication",
    "prompt": "A colleague thanks you for your help.",
    "options": [
      "I'm sorry to hear that.",
      "How old are you?",
      "You're welcome."
    ],
    "answer": 2
  },
  {
    "id": "a2-vocabulary-1",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "A hotel booking is a ___.",
    "options": [
      "receipt",
      "reservation",
      "replacement"
    ],
    "answer": 1
  },
  {
    "id": "a2-vocabulary-2",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "Which word means money returned after a purchase?",
    "options": [
      "Refund",
      "Invoice",
      "Discount"
    ],
    "answer": 0
  },
  {
    "id": "a2-vocabulary-3",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "A device that is not in use because it is broken is ___.",
    "options": [
      "available",
      "included",
      "out of service"
    ],
    "answer": 2
  },
  {
    "id": "a2-vocabulary-4",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "A train leaves from a ___.",
    "options": [
      "password",
      "platform",
      "policy"
    ],
    "answer": 1
  },
  {
    "id": "a2-vocabulary-5",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "If a meeting is moved to a later time, it is ___.",
    "options": [
      "postponed",
      "completed",
      "attached"
    ],
    "answer": 0
  },
  {
    "id": "a2-grammar-1",
    "level": "A2",
    "skill": "grammar",
    "prompt": "We ___ the device yesterday.",
    "options": [
      "tested",
      "test",
      "testing"
    ],
    "answer": 0
  },
  {
    "id": "a2-grammar-2",
    "level": "A2",
    "skill": "grammar",
    "prompt": "Look! She ___ the report now.",
    "options": [
      "writes yesterday",
      "write",
      "is writing"
    ],
    "answer": 2
  },
  {
    "id": "a2-grammar-3",
    "level": "A2",
    "skill": "grammar",
    "prompt": "I will ___ you after lunch.",
    "options": [
      "called",
      "call",
      "calls"
    ],
    "answer": 1
  },
  {
    "id": "a2-grammar-4",
    "level": "A2",
    "skill": "grammar",
    "prompt": "This laptop is ___ than mine.",
    "options": [
      "faster",
      "fastest",
      "more fast"
    ],
    "answer": 0
  },
  {
    "id": "a2-grammar-5",
    "level": "A2",
    "skill": "grammar",
    "prompt": "Did you ___ the message?",
    "options": [
      "received",
      "receives",
      "receive"
    ],
    "answer": 2
  },
  {
    "id": "a2-reading-1",
    "level": "A2",
    "skill": "reading",
    "prompt": "What must guests do before noon?",
    "options": [
      "Eat breakfast",
      "Pay for breakfast",
      "Check out"
    ],
    "answer": 2,
    "passage": "Breakfast is included and is served until ten. Please leave your room by noon."
  },
  {
    "id": "a2-reading-2",
    "level": "A2",
    "skill": "reading",
    "prompt": "Why will Faisal be late?",
    "options": [
      "He forgot the meeting",
      "The bus is delayed",
      "His office is closed"
    ],
    "answer": 1,
    "passage": "Faisal's meeting starts at nine. His bus is running twenty minutes late, so he has called his manager."
  },
  {
    "id": "a2-reading-3",
    "level": "A2",
    "skill": "reading",
    "prompt": "What should the customer bring?",
    "options": [
      "The receipt",
      "A new cable",
      "A bank statement"
    ],
    "answer": 0,
    "passage": "You can exchange an unused item within fourteen days. Bring the original receipt to the store."
  },
  {
    "id": "a2-listening-1",
    "level": "A2",
    "skill": "listening",
    "prompt": "When can the guest collect the room key?",
    "options": [
      "Before noon",
      "At nine",
      "After three"
    ],
    "answer": 2,
    "audio": "Your room will be ready after three this afternoon. You can collect the key then."
  },
  {
    "id": "a2-listening-2",
    "level": "A2",
    "skill": "listening",
    "prompt": "What happened to the screen?",
    "options": [
      "It showed the wrong date",
      "It stayed black",
      "It became brighter"
    ],
    "answer": 1,
    "audio": "I switched on the computer, but the screen stayed black."
  },
  {
    "id": "a2-listening-3",
    "level": "A2",
    "skill": "listening",
    "prompt": "What is included in the price?",
    "options": [
      "Breakfast",
      "Airport transport",
      "Dinner"
    ],
    "answer": 0,
    "audio": "The room rate includes breakfast, but dinner costs extra."
  },
  {
    "id": "a2-communication-1",
    "level": "A2",
    "skill": "communication",
    "prompt": "Your colleague asks if you can join a meeting at three. You are free.",
    "options": [
      "I will never attend meetings.",
      "The meeting is cancelled. (You do not know.)",
      "Yes, three works for me."
    ],
    "answer": 2
  },
  {
    "id": "a2-communication-2",
    "level": "A2",
    "skill": "communication",
    "prompt": "You want to ask how to get to the station.",
    "options": [
      "How many stations do you own?",
      "Could you tell me how to get to the station?",
      "I missed my station yesterday."
    ],
    "answer": 1
  },
  {
    "id": "a2-communication-3",
    "level": "A2",
    "skill": "communication",
    "prompt": "You receive a damaged product and want to exchange it.",
    "options": [
      "Could I exchange this damaged item?",
      "I would like another invoice without a product.",
      "Thank you for the perfect condition."
    ],
    "answer": 0
  },
  {
    "id": "a2-communication-4",
    "level": "A2",
    "skill": "communication",
    "prompt": "Your manager asks whether the installation is finished. It is not.",
    "options": [
      "Yes, it is completely finished.",
      "I don't know what installation means.",
      "Not yet. We are still working on it."
    ],
    "answer": 2
  },
  {
    "id": "b1-vocabulary-1",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "An issue that appears and disappears is ___.",
    "options": [
      "permanent",
      "mandatory",
      "intermittent"
    ],
    "answer": 2
  },
  {
    "id": "b1-vocabulary-2",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "The underlying reason for a failure is the ___.",
    "options": [
      "spare part",
      "root cause",
      "deadline"
    ],
    "answer": 1
  },
  {
    "id": "b1-vocabulary-3",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "A temporary alternative until a permanent fix is a ___.",
    "options": [
      "workaround",
      "milestone",
      "warranty"
    ],
    "answer": 0
  },
  {
    "id": "b1-vocabulary-4",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "To check whether a claim is true means to ___.",
    "options": [
      "postpone",
      "disappear",
      "verify"
    ],
    "answer": 2
  },
  {
    "id": "b1-vocabulary-5",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "A document showing the cost of supplied goods is an ___.",
    "options": [
      "itinerary",
      "invoice",
      "entrance"
    ],
    "answer": 1
  },
  {
    "id": "b1-grammar-1",
    "level": "B1",
    "skill": "grammar",
    "prompt": "I have worked here ___ 2022.",
    "options": [
      "for",
      "since",
      "during"
    ],
    "answer": 1
  },
  {
    "id": "b1-grammar-2",
    "level": "B1",
    "skill": "grammar",
    "prompt": "If the network fails, we ___ the backup connection.",
    "options": [
      "will use",
      "would have used",
      "used yesterday"
    ],
    "answer": 0
  },
  {
    "id": "b1-grammar-3",
    "level": "B1",
    "skill": "grammar",
    "prompt": "The report was ___ yesterday.",
    "options": [
      "submit",
      "submitting",
      "submitted"
    ],
    "answer": 2
  },
  {
    "id": "b1-grammar-4",
    "level": "B1",
    "skill": "grammar",
    "prompt": "You should ___ the logs before restarting.",
    "options": [
      "checked",
      "check",
      "to check"
    ],
    "answer": 1
  },
  {
    "id": "b1-grammar-5",
    "level": "B1",
    "skill": "grammar",
    "prompt": "She has already ___ the file.",
    "options": [
      "sent",
      "send",
      "sending"
    ],
    "answer": 0
  },
  {
    "id": "b1-reading-1",
    "level": "B1",
    "skill": "reading",
    "prompt": "Why has the team delayed deployment?",
    "options": [
      "They still need access approval",
      "The software has failed every test",
      "The client cancelled the project"
    ],
    "answer": 0,
    "passage": "Installation and testing are complete. However, the administrator account has not been approved. Deployment will start once access is granted."
  },
  {
    "id": "b1-reading-2",
    "level": "B1",
    "skill": "reading",
    "prompt": "What should passengers do if their plans change?",
    "options": [
      "Buy a ticket after the flight",
      "Go directly to the gate without notice",
      "Contact the airline before departure"
    ],
    "answer": 2,
    "passage": "Tickets may be changed for a fee. Passengers must contact the airline before the original departure time. Changes after departure are not permitted."
  },
  {
    "id": "b1-reading-3",
    "level": "B1",
    "skill": "reading",
    "prompt": "Why is the team collecting logs?",
    "options": [
      "To replace a working printer",
      "To investigate a recurring issue",
      "To close a completed booking"
    ],
    "answer": 1,
    "passage": "The connection has failed three times this week. Restarting restores it temporarily, so the support team is collecting logs to identify the cause."
  },
  {
    "id": "b1-listening-1",
    "level": "B1",
    "skill": "listening",
    "prompt": "What will happen if access is approved today?",
    "options": [
      "Integration can finish by Thursday",
      "The installation will be cancelled",
      "The team will wait until next month"
    ],
    "answer": 0,
    "audio": "If we receive the administrator account today, we can complete the integration by Thursday."
  },
  {
    "id": "b1-listening-2",
    "level": "B1",
    "skill": "listening",
    "prompt": "Why was a backup restored?",
    "options": [
      "The disk was full of photos",
      "The user wanted a new account",
      "A recent configuration change caused a problem"
    ],
    "answer": 2,
    "audio": "The service stopped after a configuration change, so we restored a clean backup and tested the system again."
  },
  {
    "id": "b1-listening-3",
    "level": "B1",
    "skill": "listening",
    "prompt": "What is the speaker asking for?",
    "options": [
      "A new travel reservation",
      "A remote troubleshooting session",
      "A refund"
    ],
    "answer": 1,
    "audio": "The fault keeps returning. Could we arrange a remote session to investigate it together?"
  },
  {
    "id": "b1-communication-1",
    "level": "B1",
    "skill": "communication",
    "prompt": "You need technical support urgently but want to remain polite.",
    "options": [
      "Could you provide urgent support with this issue?",
      "Fix it now or else.",
      "I will ignore the issue."
    ],
    "answer": 0
  },
  {
    "id": "b1-communication-2",
    "level": "B1",
    "skill": "communication",
    "prompt": "The issue continues after your first fix. Report the situation accurately.",
    "options": [
      "The issue has been resolved permanently.",
      "There was never an issue.",
      "The issue still persists after the restart."
    ],
    "answer": 2
  },
  {
    "id": "b1-communication-3",
    "level": "B1",
    "skill": "communication",
    "prompt": "You want to confirm a meeting time before arranging access.",
    "options": [
      "I have cancelled the meeting without checking.",
      "Could you confirm the time that works for you?",
      "You do not need to tell me when."
    ],
    "answer": 1
  },
  {
    "id": "b1-communication-4",
    "level": "B1",
    "skill": "communication",
    "prompt": "A colleague proposes two solutions. You want their recommendation.",
    "options": [
      "Which option would you recommend, and why?",
      "Both options are definitely wrong.",
      "There is no need to discuss the alternatives."
    ],
    "answer": 0
  },
  {
    "id": "b2-vocabulary-1",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "An action intended to reduce the impact of a risk is ___.",
    "options": [
      "ambiguity",
      "restriction",
      "mitigation"
    ],
    "answer": 2
  },
  {
    "id": "b2-vocabulary-2",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "A condition that must be met before another activity is a ___.",
    "options": [
      "receipt",
      "prerequisite",
      "symptom"
    ],
    "answer": 1
  },
  {
    "id": "b2-vocabulary-3",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "A difference between records that should agree is a ___.",
    "options": [
      "discrepancy",
      "handover",
      "target"
    ],
    "answer": 0
  },
  {
    "id": "b2-vocabulary-4",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "The ability of a system to handle growing workload is ___.",
    "options": [
      "clarification",
      "reservation",
      "scalability"
    ],
    "answer": 2
  },
  {
    "id": "b2-vocabulary-5",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "An alternative plan for unexpected circumstances is a ___.",
    "options": [
      "boarding pass",
      "contingency plan",
      "source file"
    ],
    "answer": 1
  },
  {
    "id": "b2-grammar-1",
    "level": "B2",
    "skill": "grammar",
    "prompt": "By the time we arrived, the train had ___.",
    "options": [
      "leave",
      "left",
      "leaving"
    ],
    "answer": 1
  },
  {
    "id": "b2-grammar-2",
    "level": "B2",
    "skill": "grammar",
    "prompt": "She asked where I ___.",
    "options": [
      "worked",
      "did work I",
      "was I work"
    ],
    "answer": 0
  },
  {
    "id": "b2-grammar-3",
    "level": "B2",
    "skill": "grammar",
    "prompt": "My laptop, ___ is new, has a long battery life.",
    "options": [
      "that",
      "who",
      "which"
    ],
    "answer": 2
  },
  {
    "id": "b2-grammar-4",
    "level": "B2",
    "skill": "grammar",
    "prompt": "If I had accepted the offer, I ___ in London now.",
    "options": [
      "will be",
      "would be",
      "had been"
    ],
    "answer": 1
  },
  {
    "id": "b2-grammar-5",
    "level": "B2",
    "skill": "grammar",
    "prompt": "The manager said she ___ call the following day.",
    "options": [
      "would",
      "will have",
      "calls"
    ],
    "answer": 0
  },
  {
    "id": "b2-reading-1",
    "level": "B2",
    "skill": "reading",
    "prompt": "What is the writer's main concern?",
    "options": [
      "The test conditions did not match production",
      "The team used too many test devices",
      "The test documents were missing"
    ],
    "answer": 0,
    "passage": "The trial succeeded with a limited workload. Nevertheless, its results cannot establish production readiness because the expected traffic is substantially higher."
  },
  {
    "id": "b2-reading-2",
    "level": "B2",
    "skill": "reading",
    "prompt": "What is the purpose of the alternative plan?",
    "options": [
      "To cancel the project regardless of approval",
      "To avoid documenting the risk",
      "To reduce disruption if approval is delayed"
    ],
    "answer": 2,
    "passage": "The supplier expects approval this week. To mitigate the risk of a delay, the project team has prepared an alternative schedule that preserves the most critical activities."
  },
  {
    "id": "b2-reading-3",
    "level": "B2",
    "skill": "reading",
    "prompt": "What does the policy require before a change is made?",
    "options": [
      "Immediate deployment without notification",
      "A review and documented rollback plan",
      "Only a verbal agreement after deployment"
    ],
    "answer": 1,
    "passage": "Changes affecting live services must be reviewed and accompanied by a rollback plan. Emergency exceptions require explicit authorization and retrospective documentation."
  },
  {
    "id": "b2-listening-1",
    "level": "B2",
    "skill": "listening",
    "prompt": "What does the speaker recommend?",
    "options": [
      "A limited rollout followed by validation",
      "Deploying to all users immediately",
      "Cancelling every planned improvement"
    ],
    "answer": 0,
    "audio": "Although the pilot performed well, we should release the change to a small group first and validate it under real conditions."
  },
  {
    "id": "b2-listening-2",
    "level": "B2",
    "skill": "listening",
    "prompt": "Why does the customer disagree with the fee?",
    "options": [
      "The service was delivered early",
      "The invoice was paid twice",
      "It was not disclosed in the original offer"
    ],
    "answer": 2,
    "audio": "I understand that there are additional costs, but the fee was not disclosed when I accepted the original offer."
  },
  {
    "id": "b2-listening-3",
    "level": "B2",
    "skill": "listening",
    "prompt": "What remains unresolved?",
    "options": [
      "The installation itself",
      "Approval of the administrator account",
      "The documentation format"
    ],
    "answer": 1,
    "audio": "We have completed the installation and verified the imported files. The only outstanding dependency is approval of the administrator account."
  },
  {
    "id": "b2-communication-1",
    "level": "B2",
    "skill": "communication",
    "prompt": "You disagree with a proposed deadline because a dependency is unresolved.",
    "options": [
      "I am concerned the deadline may be unrealistic until access is approved.",
      "The deadline is stupid.",
      "I agree it will definitely be met regardless of access."
    ],
    "answer": 0
  },
  {
    "id": "b2-communication-2",
    "level": "B2",
    "skill": "communication",
    "prompt": "You need to request evidence for an incident explanation.",
    "options": [
      "We should assume the first explanation is correct.",
      "There is no reason to collect logs.",
      "Could you share the evidence that supports the proposed root cause?"
    ],
    "answer": 2
  },
  {
    "id": "b2-communication-3",
    "level": "B2",
    "skill": "communication",
    "prompt": "A customer complains about a late refund. Respond constructively.",
    "options": [
      "That is not my problem.",
      "I understand your concern; let me check the transaction and confirm the next steps.",
      "You should stop contacting us."
    ],
    "answer": 1
  },
  {
    "id": "b2-communication-4",
    "level": "B2",
    "skill": "communication",
    "prompt": "A change carries a risk. You want to propose a safer approach.",
    "options": [
      "I suggest a phased rollout with a documented rollback plan.",
      "Let's skip testing and deploy immediately.",
      "We should hide the risk from the team."
    ],
    "answer": 0
  },
  {
    "id": "c1-vocabulary-1",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "To support a claim with evidence is to ___.",
    "options": [
      "substantiate",
      "obscure",
      "withdraw"
    ],
    "answer": 0
  },
  {
    "id": "c1-vocabulary-2",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "A compromise between competing benefits is a ___.",
    "options": [
      "prerequisite",
      "discrepancy",
      "trade-off"
    ],
    "answer": 2
  },
  {
    "id": "c1-vocabulary-3",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "Something that depends on a condition is ___.",
    "options": [
      "indifferent to it",
      "contingent on it",
      "exempt from it"
    ],
    "answer": 1
  },
  {
    "id": "c1-vocabulary-4",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "To express the same point again for emphasis is to ___.",
    "options": [
      "reiterate",
      "invalidate",
      "overlook"
    ],
    "answer": 0
  },
  {
    "id": "c1-vocabulary-5",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "Close and critical examination is ___.",
    "options": [
      "compliance",
      "availability",
      "scrutiny"
    ],
    "answer": 2
  },
  {
    "id": "c1-grammar-1",
    "level": "C1",
    "skill": "grammar",
    "prompt": "Never ___ I encountered such a persistent failure.",
    "options": [
      "did had",
      "am",
      "have"
    ],
    "answer": 2
  },
  {
    "id": "c1-grammar-2",
    "level": "C1",
    "skill": "grammar",
    "prompt": "It was the firewall ___ blocked the connection.",
    "options": [
      "who",
      "that",
      "where"
    ],
    "answer": 1
  },
  {
    "id": "c1-grammar-3",
    "level": "C1",
    "skill": "grammar",
    "prompt": "The evidence rules out his involvement. He ___ have caused the failure.",
    "options": [
      "can't",
      "might",
      "should"
    ],
    "answer": 0
  },
  {
    "id": "c1-grammar-4",
    "level": "C1",
    "skill": "grammar",
    "prompt": "Having ___ the report, she sent it to the team.",
    "options": [
      "completing",
      "complete",
      "completed"
    ],
    "answer": 2
  },
  {
    "id": "c1-grammar-5",
    "level": "C1",
    "skill": "grammar",
    "prompt": "Only after the tests ___ we authorize the release.",
    "options": [
      "were",
      "did",
      "had been"
    ],
    "answer": 1
  },
  {
    "id": "c1-reading-1",
    "level": "C1",
    "skill": "reading",
    "prompt": "Which claim is justified by the passage?",
    "options": [
      "The hypothesis has been definitively disproved",
      "The evidence supports the hypothesis but does not rule out alternatives",
      "The observed correlation proves the cause"
    ],
    "answer": 1,
    "passage": "The fault was reproduced under controlled conditions, albeit with a reduced workload. The observation lends credence to the proposed explanation, but alternative causes have not yet been excluded."
  },
  {
    "id": "c1-reading-2",
    "level": "C1",
    "skill": "reading",
    "prompt": "What is implied about the agreement?",
    "options": [
      "Its benefits depend on clearly defining the cap",
      "It guarantees unlimited emergency support",
      "It eliminates the need to consider usage"
    ],
    "answer": 0,
    "passage": "A fixed annual fee may be viable, provided the cap on emergency visits reflects actual demand. Without that qualification, the apparent savings could be offset by additional charges."
  },
  {
    "id": "c1-reading-3",
    "level": "C1",
    "skill": "reading",
    "prompt": "What trade-off is the author emphasizing?",
    "options": [
      "Documentation cost versus hotel expenses",
      "Customer demand versus employee attendance",
      "Short-term speed versus longer-term reliability"
    ],
    "answer": 2,
    "passage": "Accelerating the rollout would meet the immediate deadline, but it would also curtail the validation period. The resulting uncertainty could undermine service reliability over the longer term."
  },
  {
    "id": "c1-listening-1",
    "level": "C1",
    "skill": "listening",
    "prompt": "How does the speaker qualify the evidence?",
    "options": [
      "It conclusively identifies every cause",
      "It is encouraging but insufficient to establish causation",
      "It is entirely irrelevant to the investigation"
    ],
    "answer": 1,
    "audio": "The findings are encouraging, insofar as they corroborate our initial assessment. Nevertheless, they do not establish a causal relationship."
  },
  {
    "id": "c1-listening-2",
    "level": "C1",
    "skill": "listening",
    "prompt": "What does the speaker propose as a condition?",
    "options": [
      "Validation at peak load before rollout",
      "Approval after all users are affected",
      "Removal of the monitoring system"
    ],
    "answer": 0,
    "audio": "I would support a phased rollout, contingent on successful validation at peak load and explicit rollback criteria."
  },
  {
    "id": "c1-listening-3",
    "level": "C1",
    "skill": "listening",
    "prompt": "What is the main implication?",
    "options": [
      "The service is necessarily free",
      "The contract covers all unexpected expenses",
      "A cheaper rate may not mean lower overall cost"
    ],
    "answer": 2,
    "audio": "The advertised rate is attractive, albeit somewhat misleading if emergency visits incur additional charges. We need to assess the total cost rather than the headline figure."
  },
  {
    "id": "c1-communication-1",
    "level": "C1",
    "skill": "communication",
    "prompt": "You need to challenge an unproven conclusion without dismissing the team's work.",
    "options": [
      "Your work is worthless because uncertainty remains.",
      "The findings are promising, but could we distinguish correlation from causation before drawing a conclusion?",
      "The correlation is sufficient proof in every case."
    ],
    "answer": 1
  },
  {
    "id": "c1-communication-2",
    "level": "C1",
    "skill": "communication",
    "prompt": "You want to negotiate a fixed fee subject to a realistic cap.",
    "options": [
      "We could consider a fixed fee, provided the cap reflects our actual usage.",
      "We accept any fee without qualification.",
      "We refuse to consider any terms regardless of the proposal."
    ],
    "answer": 0
  },
  {
    "id": "c1-communication-3",
    "level": "C1",
    "skill": "communication",
    "prompt": "The project lead wants fast approval despite unresolved risks. Respond professionally.",
    "options": [
      "I will approve immediately without conditions.",
      "We should conceal the remaining risks until after release.",
      "I support the objective, but approval should be contingent on successful validation and clear rollback criteria."
    ],
    "answer": 2
  },
  {
    "id": "c1-communication-4",
    "level": "C1",
    "skill": "communication",
    "prompt": "You need to request a more precise explanation of an ambiguous requirement.",
    "options": [
      "The ambiguity is irrelevant, so we should guess.",
      "Could you elaborate on the intended scope and clarify how the requirement will be assessed?",
      "Please replace the requirement with any wording you prefer."
    ],
    "answer": 1
  }
];
export const questions:PlacementQuestion[]=[
  {
    "id": "a1-vocabulary-1",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "Which word means a place where you buy things?",
    "options": [
      "Station",
      "Shop",
      "Office"
    ],
    "answer": 1
  },
  {
    "id": "a1-vocabulary-2",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "Choose the meaning of 'tomorrow'.",
    "options": [
      "The day after today",
      "The day before today",
      "This morning"
    ],
    "answer": 0
  },
  {
    "id": "a1-vocabulary-3",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "Which word means to give money for something?",
    "options": [
      "Meet",
      "Bring",
      "Pay"
    ],
    "answer": 2
  },
  {
    "id": "a1-vocabulary-4",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "What do you drink when you are thirsty?",
    "options": [
      "Bread",
      "Water",
      "Ticket"
    ],
    "answer": 1
  },
  {
    "id": "a1-vocabulary-5",
    "level": "A1",
    "skill": "vocabulary",
    "prompt": "A person who works with you is your ___.",
    "options": [
      "Colleague",
      "Luggage",
      "Address"
    ],
    "answer": 0
  },
  {
    "id": "a1-grammar-1",
    "level": "A1",
    "skill": "grammar",
    "prompt": "I ___ a technician.",
    "options": [
      "am",
      "is",
      "are"
    ],
    "answer": 0
  },
  {
    "id": "a1-grammar-2",
    "level": "A1",
    "skill": "grammar",
    "prompt": "She ___ English every day.",
    "options": [
      "study",
      "studying",
      "studies"
    ],
    "answer": 2
  },
  {
    "id": "a1-grammar-3",
    "level": "A1",
    "skill": "grammar",
    "prompt": "He has ___ umbrella.",
    "options": [
      "a",
      "an",
      "theirs"
    ],
    "answer": 1
  },
  {
    "id": "a1-grammar-4",
    "level": "A1",
    "skill": "grammar",
    "prompt": "Please call ___. (I)",
    "options": [
      "me",
      "I",
      "my"
    ],
    "answer": 0
  },
  {
    "id": "a1-grammar-5",
    "level": "A1",
    "skill": "grammar",
    "prompt": "___ they ready?",
    "options": [
      "Is",
      "Am",
      "Are"
    ],
    "answer": 2
  },
  {
    "id": "a1-reading-1",
    "level": "A1",
    "skill": "reading",
    "prompt": "What time does the shop close?",
    "options": [
      "Nine in the morning",
      "Eight at night",
      "Six in the evening"
    ],
    "answer": 2,
    "passage": "The shop opens at nine in the morning and closes at six in the evening."
  },
  {
    "id": "a1-reading-2",
    "level": "A1",
    "skill": "reading",
    "prompt": "Where is Lina going?",
    "options": [
      "To the office",
      "To the station",
      "To the hospital"
    ],
    "answer": 1,
    "passage": "Lina has a train ticket. She is going to the station with her brother."
  },
  {
    "id": "a1-reading-3",
    "level": "A1",
    "skill": "reading",
    "prompt": "What does Omar need?",
    "options": [
      "A new bag",
      "A new phone",
      "A new ticket"
    ],
    "answer": 0,
    "passage": "Omar's bag is old. He wants to buy a new one before his trip."
  },
  {
    "id": "a1-listening-1",
    "level": "A1",
    "skill": "listening",
    "prompt": "What does the speaker want?",
    "options": [
      "A cup of tea",
      "A small coffee",
      "A glass of water"
    ],
    "answer": 2,
    "audio": "Can I have a glass of water, please?"
  },
  {
    "id": "a1-listening-2",
    "level": "A1",
    "skill": "listening",
    "prompt": "When is the meeting?",
    "options": [
      "At two",
      "At ten",
      "At six"
    ],
    "answer": 1,
    "audio": "The meeting is at ten this morning."
  },
  {
    "id": "a1-listening-3",
    "level": "A1",
    "skill": "listening",
    "prompt": "Where is the office?",
    "options": [
      "Next to the reception desk",
      "Behind the hotel",
      "Across from the shop"
    ],
    "answer": 0,
    "audio": "The office is next to the reception desk."
  },
  {
    "id": "a1-communication-1",
    "level": "A1",
    "skill": "communication",
    "prompt": "Someone says: 'Nice to meet you.' What is a suitable reply?",
    "options": [
      "It is ten riyals.",
      "I am at home.",
      "Nice to meet you, too."
    ],
    "answer": 2
  },
  {
    "id": "a1-communication-2",
    "level": "A1",
    "skill": "communication",
    "prompt": "You want to ask the price of a bag.",
    "options": [
      "Where is my bag?",
      "How much is this bag?",
      "Who has a bag?"
    ],
    "answer": 1
  },
  {
    "id": "a1-communication-3",
    "level": "A1",
    "skill": "communication",
    "prompt": "You did not hear the last word.",
    "options": [
      "Could you repeat that, please?",
      "Here is my card.",
      "I work tomorrow."
    ],
    "answer": 0
  },
  {
    "id": "a1-communication-4",
    "level": "A1",
    "skill": "communication",
    "prompt": "A colleague thanks you for your help.",
    "options": [
      "I'm sorry to hear that.",
      "How old are you?",
      "You're welcome."
    ],
    "answer": 2
  },
  {
    "id": "a2-vocabulary-1",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "A hotel booking is a ___.",
    "options": [
      "receipt",
      "reservation",
      "replacement"
    ],
    "answer": 1
  },
  {
    "id": "a2-vocabulary-2",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "Which word means money returned after a purchase?",
    "options": [
      "Refund",
      "Invoice",
      "Discount"
    ],
    "answer": 0
  },
  {
    "id": "a2-vocabulary-3",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "A device that is not in use because it is broken is ___.",
    "options": [
      "available",
      "included",
      "out of service"
    ],
    "answer": 2
  },
  {
    "id": "a2-vocabulary-4",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "A train leaves from a ___.",
    "options": [
      "password",
      "platform",
      "policy"
    ],
    "answer": 1
  },
  {
    "id": "a2-vocabulary-5",
    "level": "A2",
    "skill": "vocabulary",
    "prompt": "If a meeting is moved to a later time, it is ___.",
    "options": [
      "postponed",
      "completed",
      "attached"
    ],
    "answer": 0
  },
  {
    "id": "a2-grammar-1",
    "level": "A2",
    "skill": "grammar",
    "prompt": "We ___ the device yesterday.",
    "options": [
      "tested",
      "test",
      "testing"
    ],
    "answer": 0
  },
  {
    "id": "a2-grammar-2",
    "level": "A2",
    "skill": "grammar",
    "prompt": "Look! She ___ the report now.",
    "options": [
      "writes yesterday",
      "write",
      "is writing"
    ],
    "answer": 2
  },
  {
    "id": "a2-grammar-3",
    "level": "A2",
    "skill": "grammar",
    "prompt": "I will ___ you after lunch.",
    "options": [
      "called",
      "call",
      "calls"
    ],
    "answer": 1
  },
  {
    "id": "a2-grammar-4",
    "level": "A2",
    "skill": "grammar",
    "prompt": "This laptop is ___ than mine.",
    "options": [
      "faster",
      "fastest",
      "more fast"
    ],
    "answer": 0
  },
  {
    "id": "a2-grammar-5",
    "level": "A2",
    "skill": "grammar",
    "prompt": "Did you ___ the message?",
    "options": [
      "received",
      "receives",
      "receive"
    ],
    "answer": 2
  },
  {
    "id": "a2-reading-1",
    "level": "A2",
    "skill": "reading",
    "prompt": "What must guests do before noon?",
    "options": [
      "Eat breakfast",
      "Pay for breakfast",
      "Check out"
    ],
    "answer": 2,
    "passage": "Breakfast is included and is served until ten. Please leave your room by noon."
  },
  {
    "id": "a2-reading-2",
    "level": "A2",
    "skill": "reading",
    "prompt": "Why will Faisal be late?",
    "options": [
      "He forgot the meeting",
      "The bus is delayed",
      "His office is closed"
    ],
    "answer": 1,
    "passage": "Faisal's meeting starts at nine. His bus is running twenty minutes late, so he has called his manager."
  },
  {
    "id": "a2-reading-3",
    "level": "A2",
    "skill": "reading",
    "prompt": "What should the customer bring?",
    "options": [
      "The receipt",
      "A new cable",
      "A bank statement"
    ],
    "answer": 0,
    "passage": "You can exchange an unused item within fourteen days. Bring the original receipt to the store."
  },
  {
    "id": "a2-listening-1",
    "level": "A2",
    "skill": "listening",
    "prompt": "When can the guest collect the room key?",
    "options": [
      "Before noon",
      "At nine",
      "After three"
    ],
    "answer": 2,
    "audio": "Your room will be ready after three this afternoon. You can collect the key then."
  },
  {
    "id": "a2-listening-2",
    "level": "A2",
    "skill": "listening",
    "prompt": "What happened to the screen?",
    "options": [
      "It showed the wrong date",
      "It stayed black",
      "It became brighter"
    ],
    "answer": 1,
    "audio": "I switched on the computer, but the screen stayed black."
  },
  {
    "id": "a2-listening-3",
    "level": "A2",
    "skill": "listening",
    "prompt": "What is included in the price?",
    "options": [
      "Breakfast",
      "Airport transport",
      "Dinner"
    ],
    "answer": 0,
    "audio": "The room rate includes breakfast, but dinner costs extra."
  },
  {
    "id": "a2-communication-1",
    "level": "A2",
    "skill": "communication",
    "prompt": "Your colleague asks if you can join a meeting at three. You are free.",
    "options": [
      "I will never attend meetings.",
      "The meeting is cancelled. (You do not know.)",
      "Yes, three works for me."
    ],
    "answer": 2
  },
  {
    "id": "a2-communication-2",
    "level": "A2",
    "skill": "communication",
    "prompt": "You want to ask how to get to the station.",
    "options": [
      "How many stations do you own?",
      "Could you tell me how to get to the station?",
      "I missed my station yesterday."
    ],
    "answer": 1
  },
  {
    "id": "a2-communication-3",
    "level": "A2",
    "skill": "communication",
    "prompt": "You receive a damaged product and want to exchange it.",
    "options": [
      "Could I exchange this damaged item?",
      "I would like another invoice without a product.",
      "Thank you for the perfect condition."
    ],
    "answer": 0
  },
  {
    "id": "a2-communication-4",
    "level": "A2",
    "skill": "communication",
    "prompt": "Your manager asks whether the installation is finished. It is not.",
    "options": [
      "Yes, it is completely finished.",
      "I don't know what installation means.",
      "Not yet. We are still working on it."
    ],
    "answer": 2
  },
  {
    "id": "b1-vocabulary-1",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "An issue that appears and disappears is ___.",
    "options": [
      "permanent",
      "mandatory",
      "intermittent"
    ],
    "answer": 2
  },
  {
    "id": "b1-vocabulary-2",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "The underlying reason for a failure is the ___.",
    "options": [
      "spare part",
      "root cause",
      "deadline"
    ],
    "answer": 1
  },
  {
    "id": "b1-vocabulary-3",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "A temporary alternative until a permanent fix is a ___.",
    "options": [
      "workaround",
      "milestone",
      "warranty"
    ],
    "answer": 0
  },
  {
    "id": "b1-vocabulary-4",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "To check whether a claim is true means to ___.",
    "options": [
      "postpone",
      "disappear",
      "verify"
    ],
    "answer": 2
  },
  {
    "id": "b1-vocabulary-5",
    "level": "B1",
    "skill": "vocabulary",
    "prompt": "A document showing the cost of supplied goods is an ___.",
    "options": [
      "itinerary",
      "invoice",
      "entrance"
    ],
    "answer": 1
  },
  {
    "id": "b1-grammar-1",
    "level": "B1",
    "skill": "grammar",
    "prompt": "I have worked here ___ 2022.",
    "options": [
      "for",
      "since",
      "during"
    ],
    "answer": 1
  },
  {
    "id": "b1-grammar-2",
    "level": "B1",
    "skill": "grammar",
    "prompt": "If the network fails, we ___ the backup connection.",
    "options": [
      "will use",
      "would have used",
      "used yesterday"
    ],
    "answer": 0
  },
  {
    "id": "b1-grammar-3",
    "level": "B1",
    "skill": "grammar",
    "prompt": "The report was ___ yesterday.",
    "options": [
      "submit",
      "submitting",
      "submitted"
    ],
    "answer": 2
  },
  {
    "id": "b1-grammar-4",
    "level": "B1",
    "skill": "grammar",
    "prompt": "You should ___ the logs before restarting.",
    "options": [
      "checked",
      "check",
      "to check"
    ],
    "answer": 1
  },
  {
    "id": "b1-grammar-5",
    "level": "B1",
    "skill": "grammar",
    "prompt": "She has already ___ the file.",
    "options": [
      "sent",
      "send",
      "sending"
    ],
    "answer": 0
  },
  {
    "id": "b1-reading-1",
    "level": "B1",
    "skill": "reading",
    "prompt": "Why has the team delayed deployment?",
    "options": [
      "They still need access approval",
      "The software has failed every test",
      "The client cancelled the project"
    ],
    "answer": 0,
    "passage": "Installation and testing are complete. However, the administrator account has not been approved. Deployment will start once access is granted."
  },
  {
    "id": "b1-reading-2",
    "level": "B1",
    "skill": "reading",
    "prompt": "What should passengers do if their plans change?",
    "options": [
      "Buy a ticket after the flight",
      "Go directly to the gate without notice",
      "Contact the airline before departure"
    ],
    "answer": 2,
    "passage": "Tickets may be changed for a fee. Passengers must contact the airline before the original departure time. Changes after departure are not permitted."
  },
  {
    "id": "b1-reading-3",
    "level": "B1",
    "skill": "reading",
    "prompt": "Why is the team collecting logs?",
    "options": [
      "To replace a working printer",
      "To investigate a recurring issue",
      "To close a completed booking"
    ],
    "answer": 1,
    "passage": "The connection has failed three times this week. Restarting restores it temporarily, so the support team is collecting logs to identify the cause."
  },
  {
    "id": "b1-listening-1",
    "level": "B1",
    "skill": "listening",
    "prompt": "What will happen if access is approved today?",
    "options": [
      "Integration can finish by Thursday",
      "The installation will be cancelled",
      "The team will wait until next month"
    ],
    "answer": 0,
    "audio": "If we receive the administrator account today, we can complete the integration by Thursday."
  },
  {
    "id": "b1-listening-2",
    "level": "B1",
    "skill": "listening",
    "prompt": "Why was a backup restored?",
    "options": [
      "The disk was full of photos",
      "The user wanted a new account",
      "A recent configuration change caused a problem"
    ],
    "answer": 2,
    "audio": "The service stopped after a configuration change, so we restored a clean backup and tested the system again."
  },
  {
    "id": "b1-listening-3",
    "level": "B1",
    "skill": "listening",
    "prompt": "What is the speaker asking for?",
    "options": [
      "A new travel reservation",
      "A remote troubleshooting session",
      "A refund"
    ],
    "answer": 1,
    "audio": "The fault keeps returning. Could we arrange a remote session to investigate it together?"
  },
  {
    "id": "b1-communication-1",
    "level": "B1",
    "skill": "communication",
    "prompt": "You need technical support urgently but want to remain polite.",
    "options": [
      "Could you provide urgent support with this issue?",
      "Fix it now or else.",
      "I will ignore the issue."
    ],
    "answer": 0
  },
  {
    "id": "b1-communication-2",
    "level": "B1",
    "skill": "communication",
    "prompt": "The issue continues after your first fix. Report the situation accurately.",
    "options": [
      "The issue has been resolved permanently.",
      "There was never an issue.",
      "The issue still persists after the restart."
    ],
    "answer": 2
  },
  {
    "id": "b1-communication-3",
    "level": "B1",
    "skill": "communication",
    "prompt": "You want to confirm a meeting time before arranging access.",
    "options": [
      "I have cancelled the meeting without checking.",
      "Could you confirm the time that works for you?",
      "You do not need to tell me when."
    ],
    "answer": 1
  },
  {
    "id": "b1-communication-4",
    "level": "B1",
    "skill": "communication",
    "prompt": "A colleague proposes two solutions. You want their recommendation.",
    "options": [
      "Which option would you recommend, and why?",
      "Both options are definitely wrong.",
      "There is no need to discuss the alternatives."
    ],
    "answer": 0
  },
  {
    "id": "b2-vocabulary-1",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "An action intended to reduce the impact of a risk is ___.",
    "options": [
      "ambiguity",
      "restriction",
      "mitigation"
    ],
    "answer": 2
  },
  {
    "id": "b2-vocabulary-2",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "A condition that must be met before another activity is a ___.",
    "options": [
      "receipt",
      "prerequisite",
      "symptom"
    ],
    "answer": 1
  },
  {
    "id": "b2-vocabulary-3",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "A difference between records that should agree is a ___.",
    "options": [
      "discrepancy",
      "handover",
      "target"
    ],
    "answer": 0
  },
  {
    "id": "b2-vocabulary-4",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "The ability of a system to handle growing workload is ___.",
    "options": [
      "clarification",
      "reservation",
      "scalability"
    ],
    "answer": 2
  },
  {
    "id": "b2-vocabulary-5",
    "level": "B2",
    "skill": "vocabulary",
    "prompt": "An alternative plan for unexpected circumstances is a ___.",
    "options": [
      "boarding pass",
      "contingency plan",
      "source file"
    ],
    "answer": 1
  },
  {
    "id": "b2-grammar-1",
    "level": "B2",
    "skill": "grammar",
    "prompt": "By the time we arrived, the train had ___.",
    "options": [
      "leave",
      "left",
      "leaving"
    ],
    "answer": 1
  },
  {
    "id": "b2-grammar-2",
    "level": "B2",
    "skill": "grammar",
    "prompt": "She asked where I ___.",
    "options": [
      "worked",
      "did work I",
      "was I work"
    ],
    "answer": 0
  },
  {
    "id": "b2-grammar-3",
    "level": "B2",
    "skill": "grammar",
    "prompt": "My laptop, ___ is new, has a long battery life.",
    "options": [
      "that",
      "who",
      "which"
    ],
    "answer": 2
  },
  {
    "id": "b2-grammar-4",
    "level": "B2",
    "skill": "grammar",
    "prompt": "If I had accepted the offer, I ___ in London now.",
    "options": [
      "will be",
      "would be",
      "had been"
    ],
    "answer": 1
  },
  {
    "id": "b2-grammar-5",
    "level": "B2",
    "skill": "grammar",
    "prompt": "The manager said she ___ call the following day.",
    "options": [
      "would",
      "will have",
      "calls"
    ],
    "answer": 0
  },
  {
    "id": "b2-reading-1",
    "level": "B2",
    "skill": "reading",
    "prompt": "What is the writer's main concern?",
    "options": [
      "The test conditions did not match production",
      "The team used too many test devices",
      "The test documents were missing"
    ],
    "answer": 0,
    "passage": "The trial succeeded with a limited workload. Nevertheless, its results cannot establish production readiness because the expected traffic is substantially higher."
  },
  {
    "id": "b2-reading-2",
    "level": "B2",
    "skill": "reading",
    "prompt": "What is the purpose of the alternative plan?",
    "options": [
      "To cancel the project regardless of approval",
      "To avoid documenting the risk",
      "To reduce disruption if approval is delayed"
    ],
    "answer": 2,
    "passage": "The supplier expects approval this week. To mitigate the risk of a delay, the project team has prepared an alternative schedule that preserves the most critical activities."
  },
  {
    "id": "b2-reading-3",
    "level": "B2",
    "skill": "reading",
    "prompt": "What does the policy require before a change is made?",
    "options": [
      "Immediate deployment without notification",
      "A review and documented rollback plan",
      "Only a verbal agreement after deployment"
    ],
    "answer": 1,
    "passage": "Changes affecting live services must be reviewed and accompanied by a rollback plan. Emergency exceptions require explicit authorization and retrospective documentation."
  },
  {
    "id": "b2-listening-1",
    "level": "B2",
    "skill": "listening",
    "prompt": "What does the speaker recommend?",
    "options": [
      "A limited rollout followed by validation",
      "Deploying to all users immediately",
      "Cancelling every planned improvement"
    ],
    "answer": 0,
    "audio": "Although the pilot performed well, we should release the change to a small group first and validate it under real conditions."
  },
  {
    "id": "b2-listening-2",
    "level": "B2",
    "skill": "listening",
    "prompt": "Why does the customer disagree with the fee?",
    "options": [
      "The service was delivered early",
      "The invoice was paid twice",
      "It was not disclosed in the original offer"
    ],
    "answer": 2,
    "audio": "I understand that there are additional costs, but the fee was not disclosed when I accepted the original offer."
  },
  {
    "id": "b2-listening-3",
    "level": "B2",
    "skill": "listening",
    "prompt": "What remains unresolved?",
    "options": [
      "The installation itself",
      "Approval of the administrator account",
      "The documentation format"
    ],
    "answer": 1,
    "audio": "We have completed the installation and verified the imported files. The only outstanding dependency is approval of the administrator account."
  },
  {
    "id": "b2-communication-1",
    "level": "B2",
    "skill": "communication",
    "prompt": "You disagree with a proposed deadline because a dependency is unresolved.",
    "options": [
      "I am concerned the deadline may be unrealistic until access is approved.",
      "The deadline is stupid.",
      "I agree it will definitely be met regardless of access."
    ],
    "answer": 0
  },
  {
    "id": "b2-communication-2",
    "level": "B2",
    "skill": "communication",
    "prompt": "You need to request evidence for an incident explanation.",
    "options": [
      "We should assume the first explanation is correct.",
      "There is no reason to collect logs.",
      "Could you share the evidence that supports the proposed root cause?"
    ],
    "answer": 2
  },
  {
    "id": "b2-communication-3",
    "level": "B2",
    "skill": "communication",
    "prompt": "A customer complains about a late refund. Respond constructively.",
    "options": [
      "That is not my problem.",
      "I understand your concern; let me check the transaction and confirm the next steps.",
      "You should stop contacting us."
    ],
    "answer": 1
  },
  {
    "id": "b2-communication-4",
    "level": "B2",
    "skill": "communication",
    "prompt": "A change carries a risk. You want to propose a safer approach.",
    "options": [
      "I suggest a phased rollout with a documented rollback plan.",
      "Let's skip testing and deploy immediately.",
      "We should hide the risk from the team."
    ],
    "answer": 0
  },
  {
    "id": "c1-vocabulary-1",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "The analyst cited independent measurements to ___ her claim.",
    "options": [
      "substantiate",
      "qualify",
      "reconcile"
    ],
    "answer": 0
  },
  {
    "id": "c1-vocabulary-2",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "Choosing a faster process at the expense of accuracy involves a ___.",
    "options": [
      "discrepancy",
      "prerequisite",
      "trade-off"
    ],
    "answer": 2
  },
  {
    "id": "c1-vocabulary-3",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "The agreement will take effect only if approval is granted. Its implementation is ___.",
    "options": [
      "in accordance with approval",
      "contingent on approval",
      "subsequent to approval"
    ],
    "answer": 1
  },
  {
    "id": "c1-vocabulary-4",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "The chair repeated the same requirement for emphasis. She chose to ___ it.",
    "options": [
      "reiterate",
      "reformulate",
      "elaborate on"
    ],
    "answer": 0
  },
  {
    "id": "c1-vocabulary-5",
    "level": "C1",
    "skill": "vocabulary",
    "prompt": "The audit committee subjected the proposal to detailed, critical examination. It came under close ___.",
    "options": [
      "supervision",
      "consultation",
      "scrutiny"
    ],
    "answer": 2
  },
  {
    "id": "c1-grammar-1",
    "level": "C1",
    "skill": "grammar",
    "prompt": "Never before ___ such a discrepancy between the two datasets.",
    "options": [
      "we have encountered",
      "have encountered we",
      "have we encountered"
    ],
    "answer": 2
  },
  {
    "id": "c1-grammar-2",
    "level": "C1",
    "skill": "grammar",
    "prompt": "It was not until the second review ___ the inconsistency became apparent.",
    "options": [
      "when",
      "that",
      "which"
    ],
    "answer": 1
  },
  {
    "id": "c1-grammar-3",
    "level": "C1",
    "skill": "grammar",
    "prompt": "The authenticated access logs conclusively show that he was elsewhere. He ___ have been the person who entered the room.",
    "options": [
      "can't",
      "might",
      "must"
    ],
    "answer": 0
  },
  {
    "id": "c1-grammar-4",
    "level": "C1",
    "skill": "grammar",
    "prompt": "___ the report before the meeting, she was able to answer every question.",
    "options": [
      "Having been completed",
      "Being completed",
      "Having completed"
    ],
    "answer": 2
  },
  {
    "id": "c1-grammar-5",
    "level": "C1",
    "skill": "grammar",
    "prompt": "Only after the results had been independently verified ___ the committee authorize the release.",
    "options": [
      "had",
      "did",
      "was"
    ],
    "answer": 1
  },
  {
    "id": "c1-reading-1",
    "level": "C1",
    "skill": "reading",
    "prompt": "Which claim is justified by the passage?",
    "options": [
      "The reduced workload invalidates the proposed explanation",
      "The observation supports the explanation without establishing it uniquely",
      "Reproducing the fault establishes the proposed explanation conclusively"
    ],
    "answer": 1,
    "passage": "The fault was reproduced under controlled conditions, albeit with a reduced workload. The observation lends credence to the proposed explanation, but alternative causes have not yet been excluded."
  },
  {
    "id": "c1-reading-2",
    "level": "C1",
    "skill": "reading",
    "prompt": "What is implied about the agreement?",
    "options": [
      "The fixed fee may save money if the visit limit matches demand",
      "A higher annual fee would make the limit unnecessary",
      "Historical demand alone establishes the total cost"
    ],
    "answer": 0,
    "passage": "A fixed annual fee may be viable, provided the cap on emergency visits reflects actual demand. Without that qualification, the apparent savings could be offset by additional charges."
  },
  {
    "id": "c1-reading-3",
    "level": "C1",
    "skill": "reading",
    "prompt": "What trade-off is the author emphasizing?",
    "options": [
      "Meeting the deadline versus expanding the scope of validation",
      "Extending validation versus increasing the immediate workload",
      "Meeting the deadline versus preserving confidence in future reliability"
    ],
    "answer": 2,
    "passage": "Accelerating the rollout would meet the immediate deadline, but it would also curtail the validation period. The resulting uncertainty could undermine service reliability over the longer term."
  },
  {
    "id": "c1-listening-1",
    "level": "C1",
    "skill": "listening",
    "prompt": "How does the speaker qualify the evidence?",
    "options": [
      "The findings establish causation but not its precise mechanism",
      "They support the initial view without establishing causation",
      "They justify replacing the initial assessment with a new explanation"
    ],
    "answer": 1,
    "audio": "The findings are encouraging, insofar as they corroborate our initial assessment. Nevertheless, they do not establish a causal relationship."
  },
  {
    "id": "c1-listening-2",
    "level": "C1",
    "skill": "listening",
    "prompt": "What does the speaker propose as a condition?",
    "options": [
      "Successful peak-load validation and explicit rollback criteria before rollout",
      "Peak-load validation during the first rollout phase, followed by rollback planning",
      "Agreement on rollback criteria instead of peak-load validation"
    ],
    "answer": 0,
    "audio": "I would support a phased rollout, contingent on successful validation at peak load and explicit rollback criteria."
  },
  {
    "id": "c1-listening-3",
    "level": "C1",
    "skill": "listening",
    "prompt": "What is the main implication?",
    "options": [
      "The advertised rate is a reliable estimate of the annual total",
      "Emergency visit charges are already included in the advertised rate",
      "A lower headline rate can be offset by additional charges"
    ],
    "answer": 2,
    "audio": "The advertised rate is attractive, albeit somewhat misleading if emergency visits incur additional charges. We need to assess the total cost rather than the headline figure."
  },
  {
    "id": "c1-communication-1",
    "level": "C1",
    "skill": "communication",
    "prompt": "You need to challenge an unproven conclusion without dismissing the team's work.",
    "options": [
      "The findings are promising, so we can regard the proposed cause as established.",
      "The findings are promising, but could we distinguish correlation from causation before drawing a conclusion?",
      "The proposed cause is plausible, so further investigation should focus solely on confirming it."
    ],
    "answer": 1
  },
  {
    "id": "c1-communication-2",
    "level": "C1",
    "skill": "communication",
    "prompt": "You want to negotiate a fixed fee subject to a realistic cap.",
    "options": [
      "We could consider a fixed fee, provided the cap reflects our actual usage.",
      "We could agree to a fixed fee now and review the cap after signing.",
      "We would accept a fixed fee if the cap were removed altogether."
    ],
    "answer": 0
  },
  {
    "id": "c1-communication-3",
    "level": "C1",
    "skill": "communication",
    "prompt": "The project lead wants fast approval despite unresolved risks. Respond professionally.",
    "options": [
      "I support the objective, and we could validate the change after granting unconditional approval.",
      "I support the objective, provided the risks are documented; validation can follow deployment.",
      "I support the objective, but approval should be contingent on successful validation and clear rollback criteria."
    ],
    "answer": 2
  },
  {
    "id": "c1-communication-4",
    "level": "C1",
    "skill": "communication",
    "prompt": "You need to request a more precise explanation of an ambiguous requirement.",
    "options": [
      "Could you confirm that the current wording is sufficient for implementation?",
      "Could you elaborate on the intended scope and clarify how the requirement will be assessed?",
      "Could you suggest a deadline before we decide what the requirement covers?"
    ],
    "answer": 1
  }
];
export const questionsV3:PlacementQuestion[]=questions.map(q=>({...q,options:q.id==='c1-reading-3'?['Meeting the deadline versus reducing the scope of the rollout','Increasing workload versus reducing implementation costs','Meeting the deadline versus preserving confidence in future reliability']:[...q.options]}));
export type BankVersion=1|2|3;
export const placementBanks:Record<BankVersion,PlacementQuestion[]>={1:questionsV1,2:questions,3:questionsV3};
export const questionById=new Map(questions.map(q=>[q.id,q]));
const legacyById=new Map(questionsV1.map(q=>[q.id,q]));
const v3ById=new Map(questionsV3.map(q=>[q.id,q]));
export function bankQuestion(bank:BankVersion,id:string){return (bank===1?legacyById:bank===3?v3ById:questionById).get(id);}
