---
name: feedback-bulk-approve-randomized-scheduling
description: "Confirmed-good approach for bulk-approving many pending_review solid-que videos into the schedule at once: round-robin by source_project + call the app's own /approve endpoint sequentially."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 90aea332-8686-429f-874d-a0e4591047d0
  modified: 2026-09-13T11:57:36.434Z
---

User confirmed correct ("videos are added correctyly") on 2026-09-13 after bulk-approving all 34 pending_review videos across 8 different SOLID jobs into the schedule, 3/day, per explicit request ("randomize all vids in que, not to make thumbs the same style next to each other" + "add them to publish que, 3 vids per day" + "add all").

**Approach that worked:**
1. Pulled all `pending_review` rows with `id` + `source_project`.
2. Normalized `source_project` by stripping trailing `-v\d+` (e.g. `butan-sink-v2/v3/v4/v5` → one `butan-sink` group) — same job/footage under different cut-version suffixes is still one visual "style," must be grouped together for spacing purposes.
3. Shuffled within each group, then built the final order via repeated "pick a random group among those currently holding the most remaining items, pop one" — a round-robin that maximizes spacing between same-project items (the group with 10 items, shao-lin-china-propress-angle-stops, was the binding constraint; this method spread it out as evenly as mathematically possible instead of leaving its items clustered).
4. Called the app's own `POST /api/videos/:id/approve` sequentially, one id at a time, in that computed order — did **not** hand-compute scheduled_time/dates. The endpoint's existing `nextAvailableSlot()` logic (3 daily slots, overflow to next day) handled the actual date/slot assignment correctly on its own; driving it through the real endpoint in the desired order was sufficient to get randomized-but-spaced scheduling without duplicating its slot math.

**Why:** Confirms both the grouping heuristic (source_project, normalized, as a proxy for "same visual style") and the mechanism (drive the real endpoint in a chosen order rather than reimplementing its scheduling logic) were the right call — worth reusing as the default next time a large pending_review backlog needs bulk-scheduling with visual variety. Also directly downstream of [[feedback_verify_solid_que_status_before_stating]] — the bulk-schedule only happened after finally getting an accurate pending/queued count from `display_status` logic instead of the raw `status` column.
**How to apply:** When asked to bulk-approve/schedule a backlog of pending_review videos with a "don't repeat the same style/job back to back" constraint: group by normalized source_project, round-robin-shuffle by largest-remaining-group, then call `/approve` in that order one at a time and let the app assign real slots. Don't invent a separate scheduling/date algorithm when the app already has one that works.
