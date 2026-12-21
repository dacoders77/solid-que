---
name: project-tamarac-ac-panel-insurance
description: "SOLID trade-video job: Tamarac AC-panel wired straight to main disconnect, nearly cost the homeowner their insurance — thumbnail-only work so far, no footage folder located yet."
metadata:
  type: project
  originSessionId: ed6d7c42-0a71-4e4f-adac-621464b5d615
  modified: 2026-09-14T10:29:42.546Z
---

SOLID trade-video job: Tamarac, FL — insurance inspector nearly canceled a homeowner's policy over an AC unit tapped directly onto the main electrical disconnect panel with no branch circuit (code violation). Fix: electrician pulled new wire through the house, installed a sub-panel (original was too small), rerouted the AC through it.
- 3 title/story variants given (no text.txt found — pasted directly in chat): (1) "🚨 Insurance almost dropped me over the AC panel", (2) "⚡ One AC tap almost cost me my insurance", (3) "🏠 The AC hookup was about to cost me my insurance".
- **RESOLVED 2026-09-13:** the real job folder is `D:\!jobs\Shao-Lin China\Sub AC panel with turtles` (customer-name folder, no "Tamarac"/"insurance"/"panel" keyword match, which is why the earlier keyword search missed it). Renders already existed there (`!render\PV 95 A1/A2/A3.mp4`), got thumbs embedded (ffmpeg attached_pic, `_thumb.mp4` output) using whatever was already in that folder's own `thumb\` (`content (1/2/3).png` — NOT the 6 photo/illustration thumbnails generated for this job in the other session's scratchpad, see caveat below), then ingested to solid-que as ids 82/83/84, `pending_review`. Marker file `render-by-claude.txt` dropped at the job root.
- **Known thumbnail mismatch, not fixed (user said proceed, don't invest more time):** the 3 files actually used from `thumb\` are 1152x2048 (not spec's 1080x1920) and 2 of the 3 share the identical title text ("Insurance almost dropped me over the AC panel") instead of each carrying its own — i.e. they do NOT appear to be the clean, verified, per-title 1080x1920 set this project's memory describes generating into scratchpad (`ac-panel-thumbs/photo_v{1,2,3}.png` / `illus_v{1,2,3}.png`). That scratchpad path no longer exists (checked under the `ed6d7c42...` session id, not found) so it couldn't be recovered/reconciled this round. If a real fix is wanted later, regenerate 3 compliant thumbnails against the live doc rather than trusting anything currently in this job's `thumb\`.
- 2026-09-13: generated 6 thumbnails per explicit request for "different styles... not only the face in the camera" — 3 photo/black-bg style (homeowner-at-panel, electrician-at-violation-tag, homeowner-at-new-subpanel) + 3 flat-illustration style (inspector+homeowner at panel, electrician pulling wire, old-panel-to-new-subpanel swap), all 1080x1920, no URL, correct per-title text verbatim. Saved only to session scratchpad (`ac-panel-thumbs/photo_v{1,2,3}.png`, `illus_v{1,2,3}.png`) since no job folder exists to place them in yet — move into the real job folder once one is created/located. Approach + a logo-consistency caveat for illustration-style batches logged in [[reference_solid_lessons_db]] (row id 56).
- House-style spec: see [[reference_solid_drive_instructions]].

**Why:** Thumbnails were requested and produced before any footage/VO/render pipeline existed for this job — unusual order vs. other SOLID jobs, worth knowing so a future session doesn't assume footage exists just because thumbnails do.
**How to apply:** When resuming, locate or create the real job folder first, move the 6 thumbnails there, and confirm with the user whether the illustration-set's 3 different invented logo marks are fine or should be normalized to one consistent lockup.

**FINAL 2026-09-14:** all 3 approved and live on Metricool: #82 Sep 24 10:00 EDT, #83 Sep 20 10:00 EDT, #84 Sep 16 10:30 EDT. The verified 6-thumbnail scratchpad set mentioned above is confirmed gone (checked, not found) — if better thumbnails are wanted later they need regenerating from scratch, not recovered.
