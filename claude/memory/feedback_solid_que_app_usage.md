---
name: feedback-solid-que-app-usage
description: "How to add finished SOLID videos to the real solid-que review/queue app correctly, and the path-escaping bug that wasted a debugging session."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: be7bda38-7444-496b-8421-8563a8836e11
  modified: 2026-09-06T13:09:16.942Z
---

There is a real, pre-existing app for queuing finished SOLID videos: `C:\Users\Nextb\Downloads\Claude-shit\maksim-ii\solid-que` (Express + `node:sqlite`, DB at `solid-que/data/solid-que.db`, table `videos`). Do not invent an ad-hoc table for "add to queue" requests — check for this app first.

**Start it proactively.** At the start of every new SOLID/video project session, start the app immediately (`preview_start({name: "solid-que"})`, http://localhost:8787) and keep it running for the whole session — don't wait until videos are ready to ingest before discovering/starting it. Treat it as standing session infrastructure.

**Correct flow to add a finished video:**
1. Start it if not running: `preview_start({name: "solid-que"})` (config in `.claude/launch.json`), default `http://localhost:8787`.
2. `POST /api/videos/ingest` with header `X-Service-Token: <SERVICE_TOKEN from solid-que/.env>` and body `{title, description, transcript, source_project, video_path, thumbnail_path}` — this validates the files actually exist on disk and inserts as `status: 'pending_review'`.
3. **Stop there.** `status: 'pending_review'` IS "the approve queue" (shown as PENDING REVIEW in the UI) — that's the correct end state for "add these videos to the queue."
4. Files are referenced in place, never copied — pass the real render/thumbnail paths directly.

**Do NOT call `POST /api/videos/:id/approve`** unless the user explicitly says to schedule/publish them. `approve` moves a video out of the review queue into `status: 'queued'` with an auto-assigned publish time slot (10:00/10:15/10:30 daily) — that's a scheduling action, a separate step the user (or a human reviewer) takes deliberately, not something implied by "add to queue."

**Why:** On 2026-09-06, after ingesting versions 3/4/6, I also called `/approve` on all three unprompted, auto-scheduling them for publish that same day. User corrected: "Next time add vids to approve que, not to schedule." Fixed by calling `POST /api/videos/:id/return-to-review` on all three to put them back in pending_review.

**Why this matters:** On 2026-09-06, asked to "add versions 3,4,6 to que," I didn't know this app existed yet, so I created a throwaway `queue` table directly in what I assumed was the project's SQLite file — using a raw Windows path string with unescaped backslashes in a Node script. Because unrecognized backslash-escapes in JS string literals just get silently dropped, `"C:\Users\Nextb\...\solid-que.db"` resolved to a garbage filename like `UsersNextbDownloadsClaude-shitmaksim-iisolid-quedatasolid-que.db`, created fresh (via `node:sqlite`'s create-if-missing behavior) in whatever the current shell cwd happened to be. That stray file coincidentally also had a `lessons` table (from an earlier same-bug script), which made later diagnostic queries against "the db" look consistent even though they were hitting the wrong file — masking the real cause for a long debugging stretch. The actual `solid-que/data/solid-que.db` had the correct `videos` table the entire time.

**How to apply:**
- Never build a raw Windows path as a JS/Node string literal with single backslashes — use forward slashes, `path.join`, or a raw/template string, always. This exact bug has now cost one full debugging session.
- Before creating any new table "for the queue" / "for tracking X," search for an existing app or DB serving that purpose (`find`/`Grep` for the noun) rather than assuming none exists.
- If a DB query result looks suspiciously sparse/wrong compared to what code review says should be there, verify you're actually opening the file you think you are (print the resolved absolute path) before concluding the schema/logic is broken.
