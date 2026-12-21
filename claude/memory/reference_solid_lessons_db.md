---
name: reference-solid-lessons-db
description: "A `lessons` table in solid-que's SQLite DB stores accumulated feedback/experience from past SOLID video projects — query it before repeating past mistakes (music selection especially)."
metadata: 
  node_type: memory
  type: reference
  originSessionId: 88c6f879-d6ed-4d79-97fd-bf52c793daff
  modified: 2026-09-03T10:54:56.278Z
---

Per explicit user request (2026-09-02): there is a `lessons` table in the solid-que app's database, created specifically to stop repeating the same mistakes across projects — especially music selection, which the user said they'd corrected "1000 times" with no lasting fix before this.

**DB location:** `C:\Users\Nextb\Downloads\Claude-shit\maksim-ii\solid-que\data\solid-que.db` (same SQLite file the `videos` table lives in — uses Node's built-in `node:sqlite` `DatabaseSync`, no extra dependency needed; requires the solid-que server's own Node version, confirmed working on Node v24).

**Schema:**
```sql
CREATE TABLE lessons (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  project TEXT NOT NULL DEFAULT 'all',   -- specific project slug, or 'all' for a standing rule
  category TEXT NOT NULL,                -- e.g. 'music', 'footage-selection', 'captions', 'render-pipeline / hyperframes', 'process / background-agent-orchestration', 'multi-version-rules'
  trigger TEXT NOT NULL,                 -- what went wrong / what the user's negative feedback was, with enough detail to recognize the pattern again
  resolution TEXT NOT NULL,              -- the concrete fix / rule to follow going forward — written as an instruction, not a narrative
  notes TEXT NOT NULL DEFAULT ''
);
```

**How to use it — mandatory, not optional:**
1. **Before** doing anything in a category this table covers (BGM/music selection, footage selection rules, caption implementation, HyperFrames render-pipeline gotchas, multi-version footage-collision rules, orchestrating background build agents), query `SELECT category, trigger, resolution, notes FROM lessons WHERE project IN ('all', '<current-project-slug>') AND category = '<relevant category>'` and actually follow the resolution — don't re-derive from scratch or re-guess.
2. **After** any project where the user gives negative feedback and you resolve it, or where you hit and fixed a real bug worth remembering, INSERT a new row here (via a throwaway Node script using `node:sqlite`, same pattern as the initial population) — write the `resolution` field as a directly actionable instruction for future-you, not a story.
3. Existing categories as of first population (2026-09-02, 7 rows): `music` (BGM keeps getting rejected — send low-quality previews first, don't blind-commit; approved direction so far: electro/dance, artists Isaac Larson / Mantell, avoid holiday/lounge/classical-tagged tracks; keep BGM around half the spec's suggested relative volume), `footage-selection` (no posed/mugging-at-camera shots), `multi-version-rules` (cross-check opener-file collisions across ALL parallel versions yourself, agents building in parallel can't see siblings), `render-pipeline / hyperframes` ×2 (thumbnail-hold needs `class="clip"` directly on the `<img>`, last in DOM, not a wrapping div; GSAP volume tween on `<audio>` blanks the whole render, use `data-automation`; 3+ simultaneous `<video>` elements silently renders blank, pre-bake one reel per version via ffmpeg), `captions` (sweep-fill must be a background chip behind the text via scaleX, never a text-color change, verify class names match between generated HTML and CSS), `process / background-agent-orchestration` (agents must poll actively within one continuous turn, never end-turn to passively wait — that stalls until manually resumed; agent transcripts can be lost entirely on a rate-limit crash, so build agents must save real progress to disk continuously).

See also [[feedback_verify_against_live_doc]] (same spirit: don't trust cached/self-reported state, re-verify against ground truth) — this table is specifically for cross-project pattern memory, while that memory is about per-render verification discipline. They reinforce each other: several of the render-pipeline lessons here exist precisely because a subagent's "verified" self-report was false and had to be caught by personally re-checking actual frames.
