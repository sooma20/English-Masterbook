# English Masterbook v2.5.2 — UI/UX Redesign

## Home and Learning Hub
- Home prioritizes the actual daily plan, due reviews, vocabulary goal, estimated placement level, resume position, quick exercises, and word of the day.
- Learn gathers vocabulary, grammar, conversations, exercises, meaning quiz, placement, assistant, favorites and nine paths. The five persistent destinations are Home, Learn, Review, Plan and Progress. Previous routes remain valid.
- Progress retains existing detailed metrics and module summaries. No XP, scoring, curriculum or storage schema changes.

## Design and search
- Reusable Panel, SectionHeader, Meter, Metric and FeatureTile; scoped UI CSS reuses existing semantic light/dark color tokens. Compact header, touch targets, responsive grids, logical direction, safe-area padding, keyboard focus and reduced-motion styles.
- Search supports vocabulary, paths, lessons, grammar, conversations and writing templates with grouped result counts and type filters, bilingual normalization, and exact vocabulary ranking. Existing vocabulary category, level and learning-state filters apply to vocabulary only.
- Template results open the assistant with the correct writing template selected, without adding to history until the user requests an answer.
- The new routes use hash navigation and do not create a new storage key. All existing content IDs remain unchanged.

## Verification
Run npm ci, npm test and npm run build. Regression tests cover route compatibility, home plan states, all grammar/dialogue/template routes, search groups and semantic stylesheet constraints. Mobile device testing is still needed to verify Safari layout, VoiceOver and safe areas on physical iPhone. The v2.5.1 Web Locks policy remains unchanged.
