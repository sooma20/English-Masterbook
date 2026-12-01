# English Masterbook v2.4.3 — Placement Test

## Assessment bank
100 authored items: vocabulary 25, grammar 25, reading 15, listening 15, communication 20. Each of the five provisional levels A1–C1 contains 20 items. Each session draws 30 unique items, six per skill, starting at B1 and interleaving skills. Correct answers increase the target level for that skill, incorrect answers decrease it, bounded to A1–C1. If a level's unused items are exhausted, the closest available level is selected. A seeded deterministic tie-break allows exact session replay and varied retakes.

## Results
An uncalibrated ordinal likelihood model uses answer correctness and item difficulty (with a multiple-choice guessing floor). The output is an informal learning recommendation, not a validated CEFR assessment. Listening can be skipped if audio is unavailable; a skip is not wrong. A skill needs at least four answered items for an estimate. An overall estimate needs at least four eligible skills; missing evidence is flagged. The assessment does not measure spoken or written production. The bank is limited and repeat exposure can affect results. Raw accuracy is descriptive, not directly comparable across adaptive sessions. Compare estimated levels cautiously. Recommendations link to existing vocabulary lessons, grammar topics and conversations at the estimated skill level.

## Storage and offline
New optional em-placement-v1 key; the current session saves every response. Up to 30 completed results are retained, oldest removed automatically when the limit is reached. Results are derived from responses, not trusted stored scores. Validation replays the exact item-selection path and rejects invalid responses. Starting another test requires completing or explicitly discarding the current session. JSON backup schema stays 1; old backups can be restored but restoration replaces data and may remove newer results. Existing grammar, vocabulary, FSRS, conversations and XP remain unchanged. Content is bundled in the PWA; offline listening requires an available device speech voice. No external service or AI API.

## Verification
Eight new regression tests cover bank integrity, difficulty adaptation, uniqueness and skill balance, score extremes, skipped listening, deterministic resume, invalid data, history limits, recommendations and backup. Run npm test and npm run build under Node 22. CI must succeed before Pages deployment.
Manual acceptance: test start, reload/resume, confirm answers, audio replay/skip, discard confirmation, results and history, real lesson links, backup on a separate browser, both themes and iPhone airplane mode. No browser-level testing or CEFR validation is claimed.
