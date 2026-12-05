# Phase 4 — interface and content cleanup
Base: d207887 (phase 3). The production workflow builds v2 and publishes v2/dist only.
## 4.1 Unified interface
Modern layout is the only live design. The old root HTML and classic source files are archived byte-for-byte at archive/phase-4. Legacy layout preference is ignored without deleting it or any learning data. Original classic pixel test is archived; live tests verify migration, RTL/LTR, dark/light and unchanged progress and voice settings.
## 4.2 Assistant content
V1 (536) and V2 (596) question IDs share 620 exact distinct question bodies in questions.json. Alias records preserve original ID and property order so frozen bank fingerprints remain valid. V3 remains derived from V2. A compact metadata index supports validation, scoring and skill evidence without loading question bodies. The full bank is imported by the lazy assistant page. Node tests compare all 1,728 historical and current question IDs, answer counts, skill and topic metadata. No answer indexes or localStorage keys change.
## Budget
CI runs the candidate npm run test:budget, builds the pinned pre-cleanup baseline d207887 independently, runs its npm run test:budget and publishes a measured before/after JSON comparison. The candidate Vite manifest checks that the assistant view is absent from static entry imports. All lazy chunks still count toward total budget and are included in PWA precache. Results must come from actual CI.
## Remaining
Curriculum examples are used synchronously by storage validation, distractor creation, home, search, review and daily learning. Moving those examples to JSON alone does not create lazy loading; the next substep must separate validation metadata from example content and preserve offline readiness before changing these paths. Full browser acceptance and approval remain pending.
