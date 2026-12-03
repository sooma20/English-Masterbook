# v2.7.1 — Unified interior presentation and header refinement
User requested consistent interior pages and header improvements. Verified production v2.7.0 build #201 before branching.
- Modern mode: compact responsive header, fixed 44px action targets, flexible brand/search columns, readable mobile title and RTL-safe layout. Preserve current search, due-review and settings actions.
- Modern interiors: bilingual page-specific title, icon, description and Home breadcrumb; consistent surfaces, controls, filters and typography. Responsive vocabulary and dialogue grids, settings columns, progress metrics and constrained focused study routes.
- Classic mode remains untouched visually; previous strict classic visual reference remains. Existing storage, audio, content and routes unchanged. Backup branch `backup/pre-v2.7.1-production` preserves the exact previous production commit.
- Add responsive header and interior screenshot/overflow tests. Existing test and performance criteria unchanged; no publication before CI passes.
- No particular header screenshot was provided, so changes address layout/overflow/visibility risks rather than a confirmed device-specific defect.
