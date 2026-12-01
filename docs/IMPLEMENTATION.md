# Implementation roadmap
1. Foundation: isolate feature branch, preserve legacy page, extract vocabulary, modular React/TypeScript/Vite shell, bilingual UI, responsive gamified dashboard, local progress. Gate: build and mobile smoke tests.
2. Learning: dictionary, cards, speech, lessons, quiz; verify all 450 entries and migration.
3. Review: validated FSRS integration, due queue, review history and mastery rules.
4. Practice: listening, dictation, sentence exercises and curated scenarios.
5. Analytics: actual event-derived metrics, daily goal, streak and category performance.
6. PWA: manifest, icons, service worker, offline and update tests, Pages deployment workflow.
7. Optional AI/cloud: separate security and cost review.
## Release policy
Keep main untouched; review feature branch, run CI and obtain approval before merging. Never publish credentials. Use relative asset URLs or Vite base './'. Export user data before schema changes. 
## Content target
1500 words, 300 sentences, 60 scenarios are editorial targets, not current inventory. Deduplicate and validate translations before publication.
