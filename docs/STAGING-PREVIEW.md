# Staging preview — v2.9.0

The application source is identical to the approved automated-test candidate `15237fef33d829ace41b0108579a0f2647fd01eb` (run 286: 219 unit + 105 browser tests). This branch adds only hosting configuration and this document. It does not change main, PR #21 or the GitHub Pages workflow.

## Deploy
Create a new **Static Site** in Render, not a replacement for an existing service. Select the repository and branch `preview/v2.9.0`. Use the repository root (leave Root Directory empty), build command from render.yaml, publish directory `v2/dist`, Node 22 and auto deploy Off. Alternatively import the branch's render.yaml as a new Blueprint. Render must grant access and successfully build before any public HTTPS URL can be confirmed. No secret is needed for this public repository. Static hosting is subject to the provider's free usage limits; do not authorize paid upgrades.

The preview must have its own hostname, not a path under the production hostname. LocalStorage, service worker and Cache Storage are isolated by origin. Hash routes require no catch-all rewrite. Browser model files are served from the preview origin, preserving same-origin CSP; the initial build downloads the pinned model assets. The noindex header is not access control: do not place personal or production data into this public preview.

## Acceptance on real iPhone
1. Open the actual assigned HTTPS URL in Safari; confirm v2.9.0 and a clean local profile.
2. Verify language switching, dark/light theme, a practical lesson, review and backup.
3. Wait for app offline readiness, install to Home Screen if desired, download the optional speech pack, pause/resume, and test all four voices.
4. Disconnect Wi-Fi/mobile data and reopen; play an uncached phrase. Test microphone permissions, listen and repeat, delete recording.
5. Reopen the existing GitHub Pages production address and confirm the original version and saved data are unchanged.

Do not import production backups into the preview unless the owner explicitly chooses to test restoration. After evaluation, delete the preview service or leave it isolated; merge PR #21 only on explicit approval and successful manual acceptance.
