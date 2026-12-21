---
name: feedback-jobs-folder-can-be-renamed-externally
description: D:\!jobs is a Google-Drive-synced folder that can get renamed/reorganized externally (seen once as !jobs -> !jobs-moved) while solid-que stores absolute paths — breaks video/thumbnail playback with no code bug involved.
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 90aea332-8686-429f-874d-a0e4591047d0
  modified: 2026-09-13T23:43:57.473Z
---

On 2026-09-13, videos #70/#84 (and others) showed "not playing" / empty player in solid-que. First case (#70) was a genuine missing file (video-5.mp4 never existed, only 4 real versions). Second case (#84, then found to affect 12 rows total including 3 unrelated pre-existing `luis-water-heater` rows) was different: the file was fine, but `D:\!jobs` itself had been renamed to `D:\!jobs-moved` on disk — confirmed via a `.tmp.driveupload` folder sitting at the D: root, indicating D: is a Google Drive Desktop sync mount that was actively reorganizing top-level folders. Every solid-que row stores an absolute `video_path`/`thumbnail_path` (by design — files are referenced in place, never copied), so a rename anywhere in that path silently breaks every row referencing it, with zero code-level bug involved.

**Why:** Wasted a debugging step assuming a per-video content problem before checking the filesystem broadly. The fix was mechanical (bulk find/replace the stale path prefix across every affected row, then verify each resolves) once the actual cause was found by checking `D:\` itself rather than just the one reported path.
**How to apply:** If a video/thumbnail suddenly won't load in solid-que and the specific file path looks otherwise correct, don't assume it's a one-off missing file — check whether a parent folder in the path got renamed/moved (`ls` the grandparent dirs, check `D:\` root for a sibling like `<name>-moved` or similar, look for Drive-sync marker folders like `.tmp.driveupload`). If confirmed, search the DB for ALL rows sharing the same stale path prefix (not just the one reported) and fix them together in one pass — this has already happened once across 3 unrelated jobs (9 rows from same-day ingests + 3 older `luis-water-heater` rows) simultaneously, not just the single video that got reported.
