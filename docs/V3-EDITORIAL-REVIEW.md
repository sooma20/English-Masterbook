# V3 targeted editorial review — 2026-12-07

Reviewed against RC 1 application commit 125b5caa5ef694effda091b63649b3be5352b350. This is a targeted language review, not certification of the whole curriculum or of every CEFR placement item.

## Scope and outcome
| Source | Examined | Outcome |
| --- | --- | --- |
| curriculum/practical-expansion.ts | 48 entries, IDs 546–593, four paths | Meanings generally suitable; suggested contextual phrasing improvements below |
| curriculum/examples-bank.json | Two bilingual examples for each of IDs 546–593 (96 pairs) | Meanings generally match; identified collocation, punctuation and translation refinements |
| grammar/content.ts and grammar/extra-questions.ts | 60 original + 100 additional questions, all 20 topics | Reviewed prompts, three options and keyed answers. No clearly incorrect keyed answer identified in this pass; wording suggestions below |
| conversations/content.ts | Ten dialogues, 60 bilingual lines, 20 comprehension/cloze questions | Keyed comprehension answers supported by dialogue; one connector question could be made more explicit and a few Arabic translations polished |

## Findings and proposed refinements

| Location | Finding | Proposed future wording |
| --- | --- | --- |
| Examples 574, first example | “I am working to improve my weakness” is an unnatural collocation | “I am working to overcome my weakness.” / أعمل على التغلب على نقطة ضعفي. |
| Examples 566, second example | “I reported my lost property” is less natural than reporting a loss or missing property | “I reported the lost property to the station staff.” / أبلغت موظفي المحطة عن المفقودات. |
| Examples 556 | “Sounds good, let's meet at six” and similar sentence join | “Sounds good. Let's meet at six.” and “Sounds good. We can book a table.” |
| Examples 547, 549, 551, 586 | Quoted expressions could be typographically distinguished from surrounding narration | Add quotation marks or use direct speech punctuation; do not alter the target phrase. |
| Entry 558 and examples | Airport check-in desk is more precisely مكتب إنهاء إجراءات السفر than generic مكتب تسجيل الوصول | Clarify airport context; preserve English target and ID. |
| Entry 564 | رحلة طيران مواصلة is understandable but less idiomatic | رحلة ربط / رحلة متابعة to convey the onward connecting flight. |
| Entry 581 and examples | مهارات قابلة للنقل is literal | مهارات قابلة للتطبيق في وظائف مختلفة, with shorter label where appropriate. |
| Grammar comparatives V1, Q1 | “more large” is a poor distractor because it can occur in marked contrastive contexts | In a new edition, choose an unequivocally incorrect inflection; retain larger as keyed answer. |
| Grammar future-will V1, Q3 | “I think the test will pass” is natural in software testing, less general for A2 learners | New edition could use “I think she will pass the test.” |
| Conversation service-negotiation, Q2 | “although” is syntactically possible in the standalone clause, even though the dialogue and intended conditional meaning support provided | Add an explicit instruction to choose the connector expressing the condition stated in the dialogue. |
| Conversation project-meeting, vocabulary dependency | اعتمادية may be confused with reliability | متطلب يعتمد عليه التنفيذ. |

No change to stable entry IDs, stored scores, answer positions, frozen grammar/placement/conversation banks, exercise history or speech assets was made in this review. The suggestions are not defects proven to break scoring. Any future question or example changes must be checked for assessment edition compatibility, translation alternatives, search, and voice playback.

## Remaining review
The other 546 vocabulary entries (including archived specialist items), their available examples, full grammar explanations and mistake notes, all placement and assistant assessment banks, and semantic uniqueness of every generated exercise combination have not received exhaustive line-by-line review in this pass. Continue targeted editorial work separately, without modifying historical scoring. Physical iPhone acceptance and explicit production approval are still required. 

## RC2 follow-up assessment review
Reviewed the 100 placement V2 question bodies and the V3 C1 reading distractor override. Keyed answers are supported in context; A1 reading-3 asks what Omar *needs* while the passage says he *wants* a new bag, and A2 reading-1 says *before noon* while the passage says *by noon*. These are minor wording candidates for a future version, not proven scoring defects. Reviewed 130 non-vocabulary assistant V2 question bodies (60 grammar, 10 reading, 10 listening, 50 dialogue replies) and the V3 override. Compared all 466 vocabulary answer keys with the 594-entry dictionary: all keyed Arabic values match; five prompts add intentional contextual qualifiers. The current assistant V3 questions word-540 and word-541 give Provided that / Subject to with overlapping Arabic conditional choices (شريطة أن and رهناً بـ). RC3 introduces assistant V4 with two replaced distractors, keeping all V1–V3 bodies/IDs and answer indices intact. Full CI and restore/history acceptance pending. Semantic review of all distractors and remaining vocabulary/examples is not exhaustive.

## RC3 vocabulary and example review
Reviewed remaining 546 dictionary entries (IDs 0–545) for headword/meaning plausibility; together with prior practical review, all 594 pairs have now been inspected. Reviewed both bilingual example pairs for each of IDs 450–545 (192 additional pairs); combined with earlier 96 pairs for 546–593, 288 of 1028 example pairs reviewed in detail. Examples bank has 514 active entries, while the library preserves 80 other entries. Meaning refinements to consider in a future version: Enable (#46) would benefit from vocalized يُفعّل to avoid confusion with يَفعل; Short circuit (#93) is more precisely قصر كهربائي / دائرة قصر in technical context; Biometric (#158) is an adjective, whereas قياسات حيوية is a noun phrase; Contingency (#475) is a contingency or possible eventuality, while contingency plan is خطة طوارئ (its examples use the plan sense); On the grounds that (#542) expresses a reason and can be translated على أساس أن / بحجة أن in context. Example #475 second sentence uses “The contingency includes an alternative supplier,” more naturally “The contingency plan includes an alternative supplier.” These are wording/sense refinements, not proven scoring defects. Preserve archived entries and existing IDs. No runtime content changed during this follow-up. Remaining 740 example pairs, full grammar explanations, historical assessment variants and semantic quality of all generated combinations are not exhaustively reviewed. RC3 test run 309 confirmed the new assistant V4 bank and preserved V3 scoring. No new bank edition proposed solely for stylistic preferences during final acceptance.

## V3.0.1 first maintenance review
Read the 200 bilingual example pairs for IDs 0–99. They generally align with the target headwords and meanings. Minor stylistic items include technical diagnostic context for symptom and failure, and more natural phrasing for restart and connectivity; no blocking mistranslation or incorrect answer was established in this slice. Keep the released example fingerprint unchanged. Total manually inspected pairs: 488/1028; 540 remain. This is a targeted human-language review, not external certification. Content changes require explicit versioned compatibility review.

## V3.0.1 Beta 1 — remaining example review
Inspected both English/Arabic example pairs for the 270 active entries in IDs 180–449 (540 pairs). IDs 100–179 have no active examples. Along with the 488 previously inspected pairs, all 1,028 active pairs have now had a first-pass editorial inspection. This is a first-pass review of wording and translation, not independent certification of each generated exercise, all alternative answers, or CEFR classification. No frozen content or stable ID changed.

| ID | Finding | Candidate treatment in a versioned content release |
| --- | --- | --- |
| 185 | Imperative Arabic “ضم محطة العمل إلى النطاق” is clearer with diacritics or a direct verb. | “ضُمَّ محطة العمل إلى النطاق” / “أضِف محطة العمل إلى النطاق”. |
| 205 | The second Arabic example narrows service dependencies to other services. Dependencies can also be resources such as a database. | “تحقق من متطلبات الخدمة التي تعتمد عليها قبل إعادة تشغيلها” or a concise contextual equivalent. |
| 218–219 | Error messages would benefit from quotation marks to distinguish literal UI strings. | Quote “Connection refused” and “Access denied”; do not change the quoted text. |
| 225 | “The installation is completed” is understandable; a status update is more idiomatic as “The installation is complete” or “The installation has been completed.” | Review sense and scoring alternatives before editing. |
| 242 | “I requested a business trip” can mean a request to arrange travel, while workplace approval may be intended. | “I requested approval for a business trip” for that specific sense. |
| 325 | “هل يمكنك مساعدتنا إن أمكن؟” is slightly redundant but preserves politeness. | Prefer a natural equivalent such as “هل يمكنك مساعدتنا، من فضلك؟”. |
| 335, 346 | “Commit” and “parsing” translations are understandable but could be more consistent with technical terminology. | Keep a glossary and distinguish parsing from general analysis. |
| 409 | Both examples explicitly refer to passport printing/engraving; entry is active in sentences-400-2 and examples-ids.json. This conflicts with the requested general-learning scope. | Prioritize a compatibility-aware archive/replacement proposal, including catalog membership, saved lesson positions, historical attempts, backup validation, generated exercise and assistant editions. Do not silently remove or repurpose the ID. |
| 417 | Printer-specific context is narrower than general English. | Consider a more broadly applicable upgrade example in a new content edition. |
| 431 | “The issue has been resolved after the restart” is understandable; “The issue was resolved after the restart” is often more natural for a completed event, depending on context. | Review target tense and teaching objective before changing. |

Remaining editorial work: full grammar explanations/mistake notes, semantic quality of distractors and generated exercise combinations, historic assessment variants, and implementation of reviewed content changes. The first-pass example review is complete; the editorial backlog is not.
