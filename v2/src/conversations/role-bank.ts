// Editorial edition 2: each pair belongs to the exact dialogue and turn.
// Original questions, positions and text in content.ts remain immutable.
import {generalConversations} from './general-dialogues.ts';
const generalIds=new Set(generalConversations.map(c=>c.id));
import {conversationById,type ConversationLine} from './content.ts';
export type ConversationBank=1|2;
export const roleDistractorsV2:Readonly<Record<string,readonly (readonly [string,string])[]>>={
  "coffee": [
    [
      "Hello. Can I have a large tea, please?",
      "Hello. I would like a glass of water, please."
    ],
    [
      "Of course. Would you like your coffee iced?",
      "Sorry, we have no small cups today."
    ],
    [
      "No milk, please. Can I pay in cash?",
      "Yes, please. Can I have a large coffee instead?"
    ],
    [
      "A small coffee costs five riyals.",
      "Your coffee and milk cost fifteen riyals."
    ],
    [
      "I will pay for the coffee in cash.",
      "Can I pay for my coffee after I drink it?"
    ],
    [
      "Your coffee will be ready in ten minutes.",
      "Sorry, your coffee order has been cancelled."
    ]
  ],
  "first-day": [
    [
      "Hi. My name is Alex.",
      "Good morning. I am here for my first interview."
    ],
    [
      "Nice to meet you, Sam. I am Jordan.",
      "Hello, Sam. I am the receptionist."
    ],
    [
      "Do you manage this office?",
      "Are you visiting the office today?"
    ],
    [
      "Yes. I work in the finance department.",
      "No. I am visiting the office for training."
    ],
    [
      "Great. Where is the meeting room?",
      "Great. What time does the office close?"
    ],
    [
      "The office is on the second floor.",
      "The office is across from the main entrance."
    ]
  ],
  "hotel": [
    [
      "Good evening. I need a room without a reservation.",
      "Good evening. My reservation is under Kim."
    ],
    [
      "Welcome. May I see your booking confirmation instead?",
      "Welcome. Your room will be ready tomorrow."
    ],
    [
      "Certainly. Is parking included in the room rate?",
      "Certainly. Can I change my room type?"
    ],
    [
      "Breakfast is served from six to nine.",
      "Breakfast is available for an additional charge."
    ],
    [
      "What time does breakfast start tomorrow?",
      "Can I extend my hotel stay for another night?"
    ],
    [
      "Checkout is at ten. Here is your room key.",
      "Checkout is at two. Please collect your key later."
    ]
  ],
  "phone-support": [
    [
      "Hello. My computer starts, but the keyboard does not work.",
      "Hello. My computer cannot connect to the network."
    ],
    [
      "I can help. Is your computer showing an error message?",
      "I can help. Have you installed any new software?"
    ],
    [
      "No, the power cable is disconnected.",
      "Yes, and the login screen is visible."
    ],
    [
      "Please disconnect the monitor and leave the computer running.",
      "Please hold the power button for thirty seconds, then wait before restarting."
    ],
    [
      "The screen is still black after the restart.",
      "The computer starts, but it shuts down again."
    ],
    [
      "Please bring the computer in for further testing.",
      "Please reinstall the computer's operating system before your next shift."
    ]
  ],
  "flight-change": [
    [
      "I need to cancel my flight and request a refund.",
      "I need to add a checked bag to my flight booking."
    ],
    [
      "Certainly. Would you like to cancel the booking entirely?",
      "Certainly. Which airport would you like to fly to instead?"
    ],
    [
      "Is there a seat available on Saturday evening?",
      "Can I move my booking to Thursday afternoon?"
    ],
    [
      "Friday morning is fully booked, but Friday evening is available.",
      "Yes, the change fee is one hundred riyals."
    ],
    [
      "That fee is too high. Please keep my original flight.",
      "That is fine. Could you move the booking to Saturday instead?"
    ],
    [
      "The flight leaves at eleven. I will email the updated booking.",
      "The flight leaves at nine, but you must collect the updated ticket at the airport."
    ]
  ],
  "remote-diagnosis": [
    [
      "The workstation has a permanent display failure. Can you arrange an on-site visit?",
      "We have a software licensing issue. Can you renew the license?"
    ],
    [
      "Yes. Could you confirm whether the connection has already been restored?",
      "Yes. Can you identify which user account has lost its password?"
    ],
    [
      "It happens only while the workstation is shutting down.",
      "It happens every time the network cable is disconnected."
    ],
    [
      "Please reset the user password and close the support ticket.",
      "Please replace the network adapter before collecting any diagnostic logs."
    ],
    [
      "I have collected the logs. The connection has been restored.",
      "I have not collected the logs because the workstation is unavailable."
    ],
    [
      "Thanks. We will close the connection incident without further investigation.",
      "Thanks. We will refer the issue to the hardware team for an on-site replacement."
    ]
  ],
  "refund": [
    [
      "I requested a refund yesterday and have already received it.",
      "I requested a replacement item, but it has not arrived."
    ],
    [
      "I understand your concern. Could you provide the delivery tracking number?",
      "I understand your concern. Would you like to cancel the refund request?"
    ],
    [
      "Here it is. I was told the refund would take fifteen business days.",
      "Here it is. I was told the refund had been rejected."
    ],
    [
      "I can see that the refund has already reached your account.",
      "I can see that the refund request is still awaiting approval."
    ],
    [
      "Could you cancel the refund and issue store credit instead?",
      "Could you confirm that the refund has already been paid?"
    ],
    [
      "I will refer it to our finance team and update you next week.",
      "I will ask our customer service team to close the refund request."
    ]
  ],
  "project-meeting": [
    [
      "Could you walk us through the costs of the completed deployment?",
      "Could you summarize the training plan for the next project?"
    ],
    [
      "The installation is still pending, although the administrator account is ready.",
      "The installation and integration are both complete."
    ],
    [
      "How will the training schedule affect our target date?",
      "How will the completed installation affect the project budget?"
    ],
    [
      "Even if access is granted today, the integration cannot finish before next month.",
      "If access is granted today, we can finish the installation by Monday."
    ],
    [
      "Please close the blocker because the administrator account is already available.",
      "Please postpone coordination with the account owner until after deployment."
    ],
    [
      "Understood. I will share the timeline next week after deployment.",
      "Understood. I will close the blocker without updating the project timeline."
    ]
  ],
  "service-negotiation": [
    [
      "Before committing, I would like to discuss the contract renewal date instead of the rate.",
      "Before committing, I would like to remove maintenance from the service contract."
    ],
    [
      "The rate includes both routine maintenance and unlimited emergency visits.",
      "The rate excludes routine maintenance but covers emergency visits."
    ],
    [
      "That distinction is significant. Would you consider charging separately for every routine visit instead?",
      "That distinction is significant. I would prefer to keep the variable fee for emergencies."
    ],
    [
      "We could offer that, provided emergency visits remain unlimited.",
      "We could offer that, provided routine maintenance is excluded from the annual fee."
    ],
    [
      "That seems unreasonable because the cap must be removed entirely.",
      "That seems reasonable only if the annual fee excludes routine maintenance."
    ],
    [
      "I will revise the service proposal after you sign the existing contract.",
      "I will send the original service proposal without specifying the cap."
    ]
  ],
  "incident-review": [
    [
      "What evidence establishes the duration of the outage rather than its root cause?",
      "Could you summarize the recovery timeline before we examine the root cause?"
    ],
    [
      "We reproduced the failure at peak load in the production environment.",
      "We observed a similar failure in the logs but could not reproduce it."
    ],
    [
      "That is useful, but the reduced workload makes any further validation unnecessary.",
      "That is useful, but we should treat the reproduction as conclusive evidence under peak load."
    ],
    [
      "Agreed. We propose a full rollout before validating the change at peak load.",
      "Agreed. We propose a phased rollout contingent only on validation at low load."
    ],
    [
      "Please outline the benefits of the rollout without specifying rollback criteria.",
      "Please outline the recovery timeline of the previous outage instead of the rollout trade-offs."
    ],
    [
      "We will document the rollback criteria after deployment and seek retrospective approval.",
      "We will seek approval for immediate deployment without documenting the rollback criteria."
    ]
  ]
};
export function dialogueLines(id:string,bank:ConversationBank=2):ConversationLine[]{
 const conversation=conversationById.get(id);if(!conversation)return [];
 const lines=conversation.lines;
 if(bank===1||generalIds.has(id))return lines;
 const pairs=roleDistractorsV2[id];
 if(!pairs||pairs.length!==lines.length)throw Error('Missing dialogue edition: '+id);
 return lines.map((l,i)=>{let n=0;return {...l,options:l.options.map((_,j)=>j===l.answer?l.en:pairs[i][n++])};});
}
