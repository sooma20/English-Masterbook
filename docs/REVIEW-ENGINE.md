# Review engine — v2.1
- Pinned ts-fsrs 5.3.2 (FSRS-6). Immutable chronological review events are the source of truth; replay reconstructs cards, avoiding Date serialization errors. Ratings are self-reported, not speaking scores.
- Legacy saved flags and card/quiz activity remain unchanged. No historical ratings inferred. New review log uses em-reviews-v1.
- Due cards first, then up to ten unseen cards per local calendar day. Again cards reappear when due, not through a fabricated interval.
- Established is a heuristic: at least three reviews and stability >=21 days; not certified mastery or observed retention.
- Daily goal counts distinct attempted items, quiz accuracy uses actual quiz attempts, streak uses local calendar dates, XP deduplicates successful card activity per item/day across legacy and review logs.
- Tests cover due queue, grades, replay, invalid records, XP, streak and empty data. CI must pass tests and TypeScript build before Pages deploys.
- Remaining: browser/device QA, export/import, backup, offline PWA, retention calibration, content expansion. LocalStorage is device/browser scoped, no cloud sync.
