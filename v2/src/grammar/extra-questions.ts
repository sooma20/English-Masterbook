// Five additional, editorially authored questions per topic. V1 is unchanged.
export const grammarExtraQuestions:Record<string,{prompt:string;options:string[];answer:number}[]>={
  "be": [
    {
      "prompt": "You ___ my neighbor.",
      "options": [
        "are",
        "am",
        "is"
      ],
      "answer": 0
    },
    {
      "prompt": "My sister ___ at home.",
      "options": [
        "am",
        "is",
        "are"
      ],
      "answer": 1
    },
    {
      "prompt": "We ___ not late.",
      "options": [
        "is",
        "am",
        "are"
      ],
      "answer": 2
    },
    {
      "prompt": "___ I in the right room?",
      "options": [
        "Am",
        "Is",
        "Are"
      ],
      "answer": 0
    },
    {
      "prompt": "The keys ___ on the table.",
      "options": [
        "is",
        "are",
        "am"
      ],
      "answer": 1
    }
  ],
  "present-simple": [
    {
      "prompt": "My brother ___ the bus to work.",
      "options": [
        "take",
        "takes",
        "taking"
      ],
      "answer": 1
    },
    {
      "prompt": "I do not ___ tea in the evening.",
      "options": [
        "drinks",
        "drinking",
        "drink"
      ],
      "answer": 2
    },
    {
      "prompt": "___ your parents live nearby?",
      "options": [
        "Do",
        "Does",
        "Is"
      ],
      "answer": 0
    },
    {
      "prompt": "The shop ___ at nine every day.",
      "options": [
        "open",
        "opens",
        "opening"
      ],
      "answer": 1
    },
    {
      "prompt": "He does not ___ on Sundays.",
      "options": [
        "works",
        "working",
        "work"
      ],
      "answer": 2
    }
  ],
  "articles": [
    {
      "prompt": "She bought ___ umbrella.",
      "options": [
        "a",
        "many",
        "an"
      ],
      "answer": 2
    },
    {
      "prompt": "He has ___ bicycle.",
      "options": [
        "a",
        "an",
        "many"
      ],
      "answer": 0
    },
    {
      "prompt": "We saw a cat. ___ cat was asleep.",
      "options": [
        "A",
        "The",
        "An"
      ],
      "answer": 1
    },
    {
      "prompt": "It takes ___ hour to get there.",
      "options": [
        "a",
        "many",
        "an"
      ],
      "answer": 2
    },
    {
      "prompt": "I need ___ new notebook.",
      "options": [
        "a",
        "an",
        "many"
      ],
      "answer": 0
    }
  ],
  "pronouns": [
    {
      "prompt": "___ are waiting for the bus. (my friends)",
      "options": [
        "They",
        "Them",
        "Their"
      ],
      "answer": 0
    },
    {
      "prompt": "Please call ___ after lunch. (he)",
      "options": [
        "he",
        "him",
        "his"
      ],
      "answer": 1
    },
    {
      "prompt": "___ are learning English. (my friend and I)",
      "options": [
        "Us",
        "Our",
        "We"
      ],
      "answer": 2
    },
    {
      "prompt": "I met ___ yesterday. (she)",
      "options": [
        "her",
        "she",
        "hers"
      ],
      "answer": 0
    },
    {
      "prompt": "They invited ___ to dinner. (we)",
      "options": [
        "we",
        "us",
        "our"
      ],
      "answer": 1
    }
  ],
  "past-simple": [
    {
      "prompt": "We ___ home at six yesterday.",
      "options": [
        "go",
        "went",
        "going"
      ],
      "answer": 1
    },
    {
      "prompt": "I did not ___ the message.",
      "options": [
        "reads",
        "reading",
        "read"
      ],
      "answer": 2
    },
    {
      "prompt": "___ you see the movie last night?",
      "options": [
        "Did",
        "Does",
        "Are"
      ],
      "answer": 0
    },
    {
      "prompt": "She ___ a new bag last week.",
      "options": [
        "buy",
        "bought",
        "buying"
      ],
      "answer": 1
    },
    {
      "prompt": "He ___ the meeting two days ago.",
      "options": [
        "attends",
        "attending",
        "attended"
      ],
      "answer": 2
    }
  ],
  "present-continuous": [
    {
      "prompt": "Listen! Someone ___ singing.",
      "options": [
        "am",
        "are",
        "is"
      ],
      "answer": 2
    },
    {
      "prompt": "They are ___ dinner right now.",
      "options": [
        "cooking",
        "cook",
        "cooks"
      ],
      "answer": 0
    },
    {
      "prompt": "I am not ___ today.",
      "options": [
        "work",
        "working",
        "works"
      ],
      "answer": 1
    },
    {
      "prompt": "___ you listening to me?",
      "options": [
        "Is",
        "Am",
        "Are"
      ],
      "answer": 2
    },
    {
      "prompt": "The children ___ playing outside now.",
      "options": [
        "are",
        "am",
        "is"
      ],
      "answer": 0
    }
  ],
  "future-will": [
    {
      "prompt": "I promise I will ___ on time.",
      "options": [
        "arrive",
        "arrives",
        "arrived"
      ],
      "answer": 0
    },
    {
      "prompt": "___ you help me tomorrow?",
      "options": [
        "Was",
        "Will",
        "Does"
      ],
      "answer": 1
    },
    {
      "prompt": "We will not ___ the appointment.",
      "options": [
        "cancelled",
        "cancels",
        "cancel"
      ],
      "answer": 2
    },
    {
      "prompt": "She will ___ the answer soon.",
      "options": [
        "know",
        "knows",
        "knew"
      ],
      "answer": 0
    },
    {
      "prompt": "I am sure they ___ be ready by Friday.",
      "options": [
        "was",
        "will",
        "does"
      ],
      "answer": 1
    }
  ],
  "comparatives": [
    {
      "prompt": "This bag is ___ than mine. (heavy)",
      "options": [
        "heaviest",
        "heavier",
        "heavyer"
      ],
      "answer": 1
    },
    {
      "prompt": "That is the ___ building in town. (tall)",
      "options": [
        "taller",
        "most tall",
        "tallest"
      ],
      "answer": 2
    },
    {
      "prompt": "This lesson is ___ difficult than the last one.",
      "options": [
        "more",
        "most",
        "muchest"
      ],
      "answer": 0
    },
    {
      "prompt": "My new phone is ___ than my old one. (good)",
      "options": [
        "best",
        "better",
        "gooder"
      ],
      "answer": 1
    },
    {
      "prompt": "It was the ___ day of the trip. (bad)",
      "options": [
        "worse",
        "baddest",
        "worst"
      ],
      "answer": 2
    }
  ],
  "present-perfect": [
    {
      "prompt": "I have never ___ to Canada.",
      "options": [
        "be",
        "being",
        "been"
      ],
      "answer": 2
    },
    {
      "prompt": "He has worked here ___ five years.",
      "options": [
        "for",
        "since",
        "at"
      ],
      "answer": 0
    },
    {
      "prompt": "___ you ever tried this dish?",
      "options": [
        "Has",
        "Have",
        "Did have"
      ],
      "answer": 1
    },
    {
      "prompt": "She has not ___ her homework yet.",
      "options": [
        "finish",
        "finishing",
        "finished"
      ],
      "answer": 2
    },
    {
      "prompt": "We have known each other ___ we were children.",
      "options": [
        "since",
        "for",
        "during"
      ],
      "answer": 0
    }
  ],
  "modal-verbs": [
    {
      "prompt": "You ___ enter without a ticket; entry is prohibited.",
      "options": [
        "must not",
        "should",
        "may"
      ],
      "answer": 0
    },
    {
      "prompt": "He might ___ late because of traffic.",
      "options": [
        "arrives",
        "arrive",
        "arrived"
      ],
      "answer": 1
    },
    {
      "prompt": "___ I borrow your pen, please?",
      "options": [
        "Am",
        "Do",
        "May"
      ],
      "answer": 2
    },
    {
      "prompt": "You ___ pay today; payment is optional. (no obligation)",
      "options": [
        "need not",
        "must",
        "must not"
      ],
      "answer": 0
    },
    {
      "prompt": "She could ___ when she was five.",
      "options": [
        "swam",
        "swim",
        "swimming"
      ],
      "answer": 1
    }
  ],
  "conditionals": [
    {
      "prompt": "If it rains tomorrow, we will ___ indoors.",
      "options": [
        "stays",
        "stay",
        "stayed"
      ],
      "answer": 1
    },
    {
      "prompt": "If I had more free time, I would ___ more.",
      "options": [
        "reads",
        "reading",
        "read"
      ],
      "answer": 2
    },
    {
      "prompt": "If you ___ the button, the light will turn on.",
      "options": [
        "press",
        "pressed",
        "pressing"
      ],
      "answer": 0
    },
    {
      "prompt": "If she lived closer, she ___ visit more often.",
      "options": [
        "will have",
        "would",
        "had"
      ],
      "answer": 1
    },
    {
      "prompt": "If I ___ you, I would ask for advice.",
      "options": [
        "am",
        "will be",
        "were"
      ],
      "answer": 2
    }
  ],
  "passive": [
    {
      "prompt": "The tickets were ___ online yesterday.",
      "options": [
        "book",
        "booking",
        "booked"
      ],
      "answer": 2
    },
    {
      "prompt": "The rooms ___ cleaned every morning.",
      "options": [
        "are",
        "does",
        "has"
      ],
      "answer": 0
    },
    {
      "prompt": "The letter will be ___ tomorrow.",
      "options": [
        "deliver",
        "delivered",
        "delivering"
      ],
      "answer": 1
    },
    {
      "prompt": "The bridge was ___ in 1990.",
      "options": [
        "build",
        "building",
        "built"
      ],
      "answer": 2
    },
    {
      "prompt": "The documents have been ___ already.",
      "options": [
        "signed",
        "sign",
        "signing"
      ],
      "answer": 0
    }
  ],
  "past-perfect": [
    {
      "prompt": "By the time I called, she had ___ home.",
      "options": [
        "left",
        "leave",
        "leaving"
      ],
      "answer": 0
    },
    {
      "prompt": "The train had already ___ when we reached the station.",
      "options": [
        "depart",
        "departed",
        "departing"
      ],
      "answer": 1
    },
    {
      "prompt": "He had not ___ before the interview began.",
      "options": [
        "eat",
        "eating",
        "eaten"
      ],
      "answer": 2
    },
    {
      "prompt": "Had they ___ the room before the guests arrived?",
      "options": [
        "prepared",
        "prepare",
        "preparing"
      ],
      "answer": 0
    },
    {
      "prompt": "When we arrived, the concert ___ already ended.",
      "options": [
        "will have",
        "had",
        "have"
      ],
      "answer": 1
    }
  ],
  "reported-speech": [
    {
      "prompt": "She said, 'I can swim.' She said she ___ swim. (backshift)",
      "options": [
        "can to",
        "could",
        "could to"
      ],
      "answer": 1
    },
    {
      "prompt": "He asked ___ I was ready. (yes/no question)",
      "options": [
        "that",
        "where",
        "whether"
      ],
      "answer": 2
    },
    {
      "prompt": "She asked what time the train ___.",
      "options": [
        "left",
        "did leave it",
        "does it leave"
      ],
      "answer": 0
    },
    {
      "prompt": "He said, 'I have finished.' He said he ___ finished. (backshift)",
      "options": [
        "has been",
        "had",
        "was been"
      ],
      "answer": 1
    },
    {
      "prompt": "They told me ___ wait outside.",
      "options": [
        "that to",
        "for to",
        "to"
      ],
      "answer": 2
    }
  ],
  "relative-clauses": [
    {
      "prompt": "The woman ___ bag was lost reported it.",
      "options": [
        "who",
        "which",
        "whose"
      ],
      "answer": 2
    },
    {
      "prompt": "The museum, ___ opened last year, is popular.",
      "options": [
        "which",
        "that",
        "who"
      ],
      "answer": 0
    },
    {
      "prompt": "This is the village ___ I grew up.",
      "options": [
        "which",
        "where",
        "whose"
      ],
      "answer": 1
    },
    {
      "prompt": "The day ___ we met was sunny.",
      "options": [
        "who",
        "whose",
        "when"
      ],
      "answer": 2
    },
    {
      "prompt": "My uncle, ___ lives abroad, is visiting.",
      "options": [
        "who",
        "that",
        "where"
      ],
      "answer": 0
    }
  ],
  "mixed-conditionals": [
    {
      "prompt": "If I had studied harder, I ___ know the answer now.",
      "options": [
        "would",
        "will have",
        "had"
      ],
      "answer": 0
    },
    {
      "prompt": "If she ___ more organized, she would have remembered yesterday. (present trait)",
      "options": [
        "had been yesterday",
        "were",
        "will be"
      ],
      "answer": 1
    },
    {
      "prompt": "If we had booked earlier, we would ___ at the hotel now.",
      "options": [
        "been",
        "being",
        "be"
      ],
      "answer": 2
    },
    {
      "prompt": "If he ___ afraid of flying, he would have joined us last week. (present trait)",
      "options": [
        "were not",
        "will not be",
        "is being"
      ],
      "answer": 0
    },
    {
      "prompt": "If they had followed the map, they ___ not be lost now.",
      "options": [
        "will have",
        "would",
        "had"
      ],
      "answer": 1
    }
  ],
  "inversion": [
    {
      "prompt": "Seldom ___ we see such a clear result.",
      "options": [
        "are",
        "do",
        "have did"
      ],
      "answer": 1
    },
    {
      "prompt": "Not until midnight ___ they return.",
      "options": [
        "had did",
        "were did",
        "did"
      ],
      "answer": 2
    },
    {
      "prompt": "Under no circumstances ___ you open this door.",
      "options": [
        "should",
        "are",
        "did had"
      ],
      "answer": 0
    },
    {
      "prompt": "Hardly had I arrived ___ the phone rang.",
      "options": [
        "than",
        "when",
        "that"
      ],
      "answer": 1
    },
    {
      "prompt": "No sooner had she left ___ it began to rain.",
      "options": [
        "when",
        "that",
        "than"
      ],
      "answer": 2
    }
  ],
  "cleft": [
    {
      "prompt": "It was the noise ___ woke me up.",
      "options": [
        "where",
        "when",
        "that"
      ],
      "answer": 2
    },
    {
      "prompt": "What I want ___ a quiet room.",
      "options": [
        "is",
        "are",
        "do"
      ],
      "answer": 0
    },
    {
      "prompt": "It is my brother ___ usually cooks dinner.",
      "options": [
        "where",
        "who",
        "when"
      ],
      "answer": 1
    },
    {
      "prompt": "It was at the station ___ we first met.",
      "options": [
        "who",
        "whose",
        "that"
      ],
      "answer": 2
    },
    {
      "prompt": "What she did ___ apologize. (past event)",
      "options": [
        "was",
        "were",
        "did"
      ],
      "answer": 0
    }
  ],
  "advanced-modals": [
    {
      "prompt": "The door is locked and she has the only key. She ___ have locked it. (strong deduction)",
      "options": [
        "must",
        "can't",
        "shouldn't"
      ],
      "answer": 0
    },
    {
      "prompt": "The lights are off, but we are not sure. They ___ have gone out. (possibility)",
      "options": [
        "must not",
        "might",
        "can't"
      ],
      "answer": 1
    },
    {
      "prompt": "You ___ have brought a coat; it was warm all day. (unnecessary action)",
      "options": [
        "mustn't",
        "couldn't",
        "needn't"
      ],
      "answer": 2
    },
    {
      "prompt": "I saw him in London at noon. He ___ have been in Tokyo at the same time.",
      "options": [
        "can't",
        "might",
        "should"
      ],
      "answer": 0
    },
    {
      "prompt": "You knew the deadline. You ___ have submitted the form earlier. (criticism)",
      "options": [
        "can",
        "should",
        "will"
      ],
      "answer": 1
    }
  ],
  "participle": [
    {
      "prompt": "Having ___ the book, she returned it.",
      "options": [
        "reading",
        "read",
        "reads"
      ],
      "answer": 1
    },
    {
      "prompt": "___ in 1890, the house needs repairs.",
      "options": [
        "Building",
        "Build",
        "Built"
      ],
      "answer": 2
    },
    {
      "prompt": "___ the answer, he asked for help. (negative)",
      "options": [
        "Not knowing",
        "Not known",
        "Having know"
      ],
      "answer": 0
    },
    {
      "prompt": "Having been ___ about the delay, we changed our plans.",
      "options": [
        "inform",
        "informed",
        "informing"
      ],
      "answer": 1
    },
    {
      "prompt": "___ along the beach, we found a shell.",
      "options": [
        "Walked by",
        "Having walk",
        "Walking"
      ],
      "answer": 2
    }
  ]
};
