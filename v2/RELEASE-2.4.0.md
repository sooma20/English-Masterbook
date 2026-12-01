# English Masterbook v2.4.0 — Learning Content

## Content changes
48 new vocabulary items (IDs 450–497), 96 bilingual examples, 8 units and 8 lessons. The 450 original entries, including 80 archived items, and all original lesson IDs and assignments remain unchanged.

| Level | Active entries | New entries |
|---|---:|---:|
| A1 | 22 | 12 |
| A2 | 100 | 6 |
| B1 | 178 | 6 |
| B2 | 100 | 6 |
| C1 | 18 | 18 |
| Total | 418 | 48 |

Total library: 498 entries. Active curriculum: 418 entries, 45 units, 83 lessons and 836 bilingual usage examples. CEFR placement is a provisional pedagogical grouping, not certified proficiency assessment. C1 coverage is an initial sample, not a complete C1 curriculum.

## Integration
- Append-only content lives in src/curriculum/expansion.ts and uses the existing data, examples and curriculum interfaces.
- All new entries participate in existing FSRS, exercises, library search, favorites, study progress and backup. No storage keys or data migration changed.
- Path units are sorted by level; existing IDs, progress and resume positions remain unchanged.
- Expand usage examples and hear their pronunciation directly in library cards, including favorites and search results.
- Weekly goal validation derives its maximum from active curriculum size.
- Entry lookup uses an indexed map rather than repeatedly scanning the full vocabulary.

## Verification
Four regression tests cover content counts, duplicate avoidance, all seven exercise modes, level filters, direct lesson links and backup compatibility. Existing tests remain. Run npm test and npm run build on Node 22; GitHub Pages deployment depends on a successful build.
Manual acceptance: test example expansion, new C1 lessons, pronunciation, offline update, and data retention on iPhone. Grammar, dialogues, placement testing and AI are deferred.
