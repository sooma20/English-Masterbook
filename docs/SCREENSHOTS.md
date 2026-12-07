# Screenshot evidence / لقطات الشاشة

The accepted phase-6 browser run [285](https://github.com/sooma20/English-Masterbook/actions/runs/47581349682) includes real screenshots as Playwright attachments in the browser-acceptance artifact (retained seven days). This is evidence from the built candidate, not proof of a production deployment.

The new documentation screenshot test captures the actual production build in the browser, using an empty synthetic learning profile. It does not use personal data or mock screenshots. Named PNGs are placed under `v2/test-results/docs-screenshots/<project>/`, included in the existing browser-acceptance artifact, and attached to the HTML report.

| File | Screen |
| --- | --- |
| `en-light-home.png` | English/light home |
| `en-light-learn.png` | Grouped learning and 13 paths |
| `en-light-lesson.png` | New practical lesson |
| `en-light-settings.png` | Audio and privacy settings |
| `ar-dark-home.png` | Arabic/dark home |
| `ar-dark-learn.png` | Arabic learning hub |

Reproduce: from v2 after `npm ci`, `npm run build` and browser installation, run `npm run test:e2e -- --grep "documentation screenshots"`. The screenshot files are generated artifacts, not committed binary files; they can be manually promoted to docs after final approval if permanent inline README images are desired.
