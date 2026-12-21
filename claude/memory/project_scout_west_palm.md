---
name: project-scout-west-palm
description: "Active SOLID trade-video project: Scout West Palm — electrician missed the amps on an electric fireplace outlet, 3-version job — footage/render locations and thumbnail state."
metadata: 
  node_type: memory
  type: project
  modified: 2026-09-14T10:29:35.653Z
  originSessionId: 90aea332-8686-429f-874d-a0e4591047d0
---

SOLID trade-video job: "Scout west palm" / electrician undersized the outlet for a new electric fireplace wall unit.
- Raw job folder: `D:\!jobs\Scout west palm` (28 DJI clips + 7 JPGs, `!text.gdoc` pointing at Google Doc `1iBDqyc22UjcUd960nWvkQSFU1ZXiAoIUBlnCLbAmngc` owned by a different account (`<client email redacted>`) — not the house-style docs, this job's own story doc).
- Job story: customer had a wall-unit built around an expensive electric fireplace in their new house; the outlet installed was only 15A but the fireplace needs 20A. The "professional" electrician spent a full day in the attic rewiring back to the panel/adding breakers to fix it — cost over $2,000 for what should've been right the first time. 3 title/story variants, one per version: (1) "⚡ Professional electrician missed the amps", (2) "😤 Two thousand dollars for one outlet", (3) "🚨 The fireplace needed more power than the outlet gave".
- Renders: `!render/PV96A1.mp4`, `PV96A2.mp4`, `PV96A3.mp4` (all 27.237s, created 2026-09-13). VOs in `!voice/` (ElevenLabs, Steven Pro Voice, 3 files, one per version, no clean numeric naming). Version-to-file mapping is **positional** (1st title block ↔ A1, 2nd ↔ A2, 3rd ↔ A3) — same convention confirmed on [[project_pavel_pump_fail]], not verified against the job's own Google Doc since the user supplied the text directly.
- Thumbnails: `!thumb/` has 3 files (`content.png`, `content (1).png`, `image-1788135235355.png`), all from 2026-08-30 ~19:56-20:14. Same defect class as Pavel's original broken set (see [[reference_solid_lessons_db]] row 55): all 3 are genuinely different photos but **all three are captioned with the same single title** ("😤 Two thousand dollars for one outlet") and all are 1152x2048 instead of the required 1080x1920. Only `content (1).png` happens to be title-correct (assigned to A2/title-2 slot); `content.png` (→A1) and `image-1788135235355.png` (→A3) show the wrong title for their video. No compliant thumbnail exists for any version yet.
- Ingested 2026-09-13 into solid-que per explicit "add to que" request (thumbnail fix NOT requested): ids 79 (v1, ⚡), 80 (v2, 😤), 81 (v3, 🚨), all `status: pending_review`, `source_project: 'scout-west-palm'`. Passed the best-available (known-mismatched) thumbnail per video since none are correct, rather than blocking or inventing new ones. Marker file `rendered-by-claude.txt` dropped at the raw job root with the 3 queue links.

**Why:** Same broken-thumbnail generation pattern as Pavel pump-fail, now confirmed on a second job from the same time window — worth treating any pre-September thumb/ folder as suspect by default.
**How to apply:** If asked to fix these thumbnails, generate 3 real compliant ones (gpt-image-2, live !Thumbnail prompt doc, 1080x1920, each version's own title, no invented URL/extra text) rather than reusing anything from `!thumb/` as-is. Renders themselves were not touched/re-encoded this round (user only asked to queue, not to embed thumbnails into the mp4s like Pavel's job).

**FINAL 2026-09-14:** all 3 approved and live on Metricool: #79 Sep 22 10:00 EDT, #80 Sep 21 10:15 EDT, #81 Sep 18 10:15 EDT. Thumbnail mismatch above still unresolved if it matters later. `D:\!jobs\...` may now resolve as `D:\!jobs-moved\...`.
