---
name: feedback-marker-file-after-ingest
description: "After ingesting SOLID videos into solid-que, always drop a '!redered-by-claude.txt' marker file with queue links into the raw footage source folder."
metadata:
  type: feedback
  originSessionId: ed6d7c42-0a71-4e4f-adac-621464b5d615
  modified: 2026-09-13T11:44:16.684Z
---

Standing rule for every SOLID job, applied automatically without being asked each time: immediately after ingesting video(s) into solid-que via `POST /api/videos/ingest`, create (or append to) a marker file in the **raw footage source folder** for that job — the folder under `D:\!jobs\...`, not the project working folder under `Claude-shit`/`claude-shit-bb`.

**Filename has changed twice on 2026-09-13 — use `render-by-claude.txt` (current):**
1. Original: `!redered-by-claude.txt` (bang prefix + "redered" typo).
2. On the Pavel pump-fail job: corrected to `rendered-by-claude.txt` (no bang, no typo).
3. Immediately after, same day: user shortened it again to `render-by-claude.txt` (drop the "-ed") and explicitly said to save this to memory.
The name keeps changing in small ways — treat whatever the user most recently typed as authoritative, don't assume it's a typo and "fix" it back to a prior version. If it changes again, update this memory again rather than guessing.

File content: one line per ingested video, `http://localhost:8787/video/<id>`, using the real numeric id returned by the ingest API response. If more videos get ingested later for the same job, read the existing file first and append rather than overwrite.

**Why:** Lets the user scan raw job folders under `D:\!jobs` and immediately tell which jobs have already been rendered/ingested, with a direct link to each one's queue entry.
**How to apply:** Do this as the very last step of the ingest workflow, every time, on every SOLID job — not just when explicitly asked. Use the `rendered-by-claude.txt` filename (see correction above). See [[reference_solid_lessons_db]] (same rule also logged there, category `solid-que-app`).
