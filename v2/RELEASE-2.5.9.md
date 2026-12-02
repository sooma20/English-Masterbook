# v2.5.9 — Inline Listening
User-requested correction to v2.5.8: remove the separate/floating audio surface.
- Existing Listen controls become live buttons (wave indicator, pause on press, resume on next press, replay after completion).
- Highlight existing visible text only; no additional transcript, dock, overlay, or panel. Conversation read mode follows current line.
- Keep audio-only exercise and placement controls; do not reveal hidden spoken answers. Settings retains original pronunciation speed controls (0.7× and 1×); per-player speed picker is removed with the panel. No storage or bank migration.
- Preserve shared cancellation and error handling, existing theme tokens, and reduced-motion support.
- CI must verify old and new behavior before deployment. Native iPhone speech remains a physical-device check.
