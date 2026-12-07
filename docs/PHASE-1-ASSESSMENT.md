# Phase 1 — assessment quality / جودة الاختبارات

Base: production v2.8.1 (02fbf08). Branch: feature/learning-quality-phase-1.
No production merge or publication in this phase.

## Implemented
- Vocabulary: shared category/unit/word-type/level-ranked distractors with seeded tests, normalized duplicate exclusion, curated synonym exclusions and contextual labels for ambiguous homographs.
- Conversations: 120 curated alternative replies across 60 turns, versioned role banks. Legacy in-progress answers keep V1 options; retries use V2. Original quiz and correct indices remain unchanged.
- Grammar: 20 topics, eight questions each (60 immutable originals + 100 additions). Edition-aware best-score denominators, historical completion and timestamps remain intact.
- Written practice: target-focused cloze with contextual fallback, sentence scramble preserving duplicate tokens and avoiding pre-solved order, strict dictation with local word-level feedback. Exercise V3 accepts previous stored attempts.
- Quality: original 450-entry fingerprint (9cc271a3, derived from production), multi-seed option checks, malformed backup rejection, old-bank and new-bank tests.

## Quality gates
Run `npm run test` then `npm run build` from v2. CI also runs coverage, import graph, mutation checks, bundle budget, audit and browser acceptance including actual Kokoro online/offline synthesis.
- Run 271: 188 unit tests and 81 browser tests passed; zero npm audit vulnerabilities.
- Run 272: regression test and build step passed; browser acceptance was still running at review time.
- The final phase-1 commit requires its own successful CI run; no test result is inferred from earlier commits.

## Decisions and limitations
- Context ranking and keyword checks are structural heuristics, not a guarantee of semantic uniqueness for every possible translation. Human editorial review of near-synonyms and new grammar questions remains recommended.
- Role practice tests recall of the studied dialogue, not the only linguistically valid response to an open-ended situation. Instructions state this explicitly.
- Dictation scores exact normalized model text, not free paraphrases. A contextual cloze fallback is labelled.
- No new runtime services, telemetry, storage key changes, vocabulary ID changes or FSRS changes.
- Physical iPhone verification remains a separate manual gate; automated WebKit is not hardware testing.
- Phase 2 speaking recognition must not send recordings to an external service. Only on-device recognition, when positively supported, may be enabled. Otherwise local recording and comparison suffice.
