# English Masterbook v2.3.5 — Quality Assurance

Release candidate for the v2.3 platform series. AI learning features remain deferred.

## Changes
- Lesson completion and the accuracy achievement use the exact 80% threshold rather than rounded percentages.
- Reject invalid exercise lesson membership and implausible future timestamps. Future study and exercise events do not count toward current XP or progress.
- The header streak includes study and exercise activity as well as review and legacy quiz activity.
- Validate legacy dates and speech preferences on startup; prevent duplicate quiz submissions; ignore normal speech cancellation errors.
- Validate backups before download. A fresh installation can export a valid backup. No existing storage keys or vocabulary IDs are changed.
- Invalid scoped learning links return safely to the home page; queues deduplicate entry IDs.
- Reduce repeated search normalization and aggregate weak entries in one pass.
- Include the service-worker source in the build fingerprint; improve update activation handling.
- Improve dark-mode controls, activity-grid contrast, focus indicators, input labels and narrow-screen layout.

## Automated checks
Run from v2 with Node 22:
```sh
npm install --no-audit --no-fund
npm test
npm run build
```
The existing GitHub Pages workflow runs regression tests, TypeScript, Vite, PWA generation and production asset verification before deployment. Seven additional QA regression tests cover exact completion threshold, future activity, invalid records, empty/corrupt backups, scoped routes and deduplicated review queues. Existing tests include PWA lifecycle simulations. A successful build is necessary but is not proof of real browser compatibility.

## Manual acceptance (pending)
- iPhone Safari: check narrow and wide screens, portrait and landscape, RTL/LTR, light/dark/system theme, keyboard and safe areas.
- Open direct links, navigate back/forward, test search, saved words, lesson resume, review grades, all exercise modes and progress.
- Export backup from a populated account; restore on a separate test browser; compare records, settings and saved lesson. Do not overwrite personal data without a backup.
- Add to Home Screen, launch online until offline readiness is reported, close, enable airplane mode, reopen, navigate and record study; reconnect and verify persistence.
- Deploy a newer test build, verify update notification and activation, confirm saved data is retained. Unsaved exercise session state may reset.
- Test local speech voices online/offline. Voice availability depends on the device.

## Known limitations
Data is device/browser-local; iOS may evict website data and installed-app storage may differ from Safari storage. Backups remain essential. CEFR placement is provisional. Exercises use model-answer matching, not AI grading. Archived vocabulary remains searchable and exportable. No browser-level end-to-end run or iPhone hardware test is claimed by this document.
