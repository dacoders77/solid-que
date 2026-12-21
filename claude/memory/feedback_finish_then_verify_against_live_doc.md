---
name: feedback-finish-then-verify-against-live-doc
description: "For SOLID video production runs, execute end-to-end without stopping for approval checkpoints, then do the doc-reload verification pass as the final step, re-rendering if anything fails."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: be7bda38-7444-496b-8421-8563a8836e11
  modified: 2026-09-03T11:23:52.973Z
---

On a SOLID trade-video build, once the user has kicked off production (footage picked, VO approved/generated, thumbnails approved), don't pause for more check-ins — keep going autonomously through composition build and render. Only surface back for things that are genuinely blocking (missing input, ambiguous data).

**Why:** User explicitly said "keep going, don't ask questions, finish the render" mid-build on the Luis de Minesota water heater job (2026-09-03), after already having approved thumbnails and footage scope. Repeated check-ins during a job already in motion are friction, not safety.

**How to apply:** Sequence is: build → render → THEN reload the live house-style doc fresh (never trust cached/earlier-fetched copy, per [[feedback_verify_against_live_doc]]) → check the actual rendered output point-by-point against every doc requirement → re-render if anything doesn't hold up. Do this verification pass as the last step, not as a running checklist that pauses the build. This mirrors the house-style doc's own §6.6 "verification is mandatory" clause, but the user is additionally saying: don't interleave it with approval-seeking — run it, then report results.
