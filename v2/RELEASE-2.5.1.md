# English Masterbook v2.5.1 — Architecture & Performance

## Architecture
- Entry point starts the storage service and mounts an error boundary.
- App shell, controller, vocabulary views, dashboard, feature routes and reusable summaries are separate.
- Feature detail screens use React lazy imports; Vite splits vendor and curriculum content into shared chunks. Content and core engines are still loaded eagerly. Measure startup on a real phone before claiming a speedup.

## Data safety
- The original seventeen storage keys, content IDs, learning semantics and backup schema 1 are unchanged.
- An exclusive Web Lock grants write access to one open application window. Other windows are read-only until reloaded after the writer closes. Browsers without Web Locks fail closed. This deliberately prioritizes preventing data loss over legacy-browser write support.
- A guarded snapshot detects unexpected changes; malformed original records are preserved, warned about and blocked from silent overwrite. A raw diagnostic export is available, separate from the standard import format.
- Restore validates first, saves a local raw pre-restore snapshot (em-recovery-v1), then runs the existing validated replacement/rollback. If the safety snapshot cannot fit, restore is refused. The raw snapshot is not automatically imported. There is no cloud sync, encryption or automatic IndexedDB migration. Older open pre-2.5.1 tabs cannot participate in Web Locks; close them before updating.

## Performance and deployment
- Memoized scoped queue and metrics, reuse FSRS replay on grade, index activity by day/entry, pre-normalize library text, visible-tab clock refresh every minute and on navigation.
- Retain one previous PWA cache for outstanding lazy chunks during a version transition. Precache all deployed build files so lazy pages remain available offline after installation.
- Commit npm-generated lockfile; use npm ci, npm cache, separate build/deploy permissions, CI on release branches and pull requests, dependency audit report. Only main can deploy. Version is sourced from package.json.
- No design changes other than safety/error/loading messaging. No new content or scoring changes.

## Verification
Run npm ci, npm test and npm run build. Storage tests cover single-writer policy, stale snapshots, corrupt records, safe restore, and missing storage. PWA test covers previous chunks. Browser acceptance remains required: multiple windows, iOS Safari Web Locks, offline lazy navigation, update, backup restore and both themes. The prior cache retention covers only one previous release.
