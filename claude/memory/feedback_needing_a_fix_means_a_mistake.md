---
name: feedback-needing-a-fix-means-a-mistake
description: "General standard from the user: needing to go back and fix something after the fact means a preventable mistake was already made — not a neutral, expected part of iterating. Verify up front, not after."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 90aea332-8686-429f-874d-a0e4591047d0
  modified: 2026-09-15T11:08:21.727Z
---

On 2026-09-15, after learning Metricool's `updateScheduledPost` can't touch an already-published post (no way to fix a wrong thumbnail retroactively), user said: "the videos must load correctly from the first attempt" and "If there is a need to go back and fix, it means that you did something wrong already."

**Why:** This reframes "catch it and fix it" as a failure mode, not a success story. Across this session, several incidents followed the same shape: act first (ingest, schedule, post), then discover something was wrong (missing thumbnail, wrong path, stale status) and patch it after. Even when the patch worked, the user's standard is that the need for the patch is itself the defect.
**How to apply:** Before any action with a real, hard-to-reverse effect (publishing, scheduling, ingesting, deleting) — not just Metricool — verify everything verifiable up front: does the referenced file actually exist and resolve, does the URL actually load, does the data match what's intended. Treat "I'll check after and fix if needed" as the wrong default for anything that can't actually be undone later. This generalizes [[feedback_metricool_pipeline_fragility]]'s "first-attempt-correctness" rule beyond Metricool specifically — apply it to any one-shot, hard-to-reverse action in this project.
