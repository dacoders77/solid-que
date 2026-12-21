---
name: feedback-verify-solid-que-status-before-stating
description: "Never report solid-que counts from the raw `status` DB column or from a guessed explanation — compute display_status (or check the live page) first. Caught making this exact mistake twice in a row."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 90aea332-8686-429f-874d-a0e4591047d0
  modified: 2026-09-13T11:54:15.491Z
---

On 2026-09-13, asked "how many vids in que app now," answered "22 queued" by running `SELECT status, COUNT(*) FROM videos GROUP BY status` and reporting the raw `status='queued'` count. User pushed back ("ther is no 22 qued vids bro"). Instead of checking the real page, guessed a second wrong explanation ("they're stale-dated, scheduled weeks in the past, that's why the UI shows nothing") and stated it as fact. User called this out again ("you bullsitting again?", "these is no 'actually' bro") — rightly, since that explanation was also never verified and turned out to be wrong too.

**The actual mechanism (confirmed by reading solid-que's own source, `solid-que/src/videos.ts` `serialize()`):** the raw `status` column deliberately never flips back from `'queued'` after a video is actually sent to Metricool/published — that's intentional (video stays "in the schedule" from the DB's point of view). The UI instead computes a separate `display_status` field: `status === 'queued' && metricool_added_at ? 'published' : status`. So the only correct way to know how many are *actually* still-queued-not-yet-published is:
```sql
SELECT COUNT(*) FROM videos WHERE status='queued' AND metricool_added_at IS NULL
```
A plain `GROUP BY status` count is misleading and will overstate "queued" by however many have already actually gone out via Metricool.

**Why:** Two confident wrong answers in a row on the same question, the second one an unverified guess presented with the same false confidence as a checked fact. The fix both times was trivial (read the actual rendered page via the browser tools, or read the 20-line `serialize()` function) and should have been the first move, not a last resort after being called out twice.
**How to apply:** For ANY "how many / what status" question about solid-que data, before answering: either (a) query using the `metricool_added_at`-aware logic above (or whatever the current equivalent is — reread `serialize()` if the schema has changed), or (b) actually load the page (`get_page_text` / `read_page`) and read what it says, rather than inferring from a raw column. Never state a causal explanation for observed behavior ("that's why X happens") unless the mechanism has actually been read in code or confirmed by direct observation — a plausible-sounding guess is not a verified fact, and presenting it as one is exactly the "bullshitting" the user is calling out. This generalizes past solid-que too: [[feedback_check_every_iteration]] and [[feedback_verify_before_delivery]] already cover the same discipline for render/thumbnail work — this is the same rule applied to database/status questions.
