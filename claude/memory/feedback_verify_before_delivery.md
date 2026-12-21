---
name: feedback-verify-before-delivery
description: "User strongly reprimanded lax final-verification on the Luis water heater SOLID video job — real defects (identical thumbnails, BGM too loud, VO cut off) shipped despite multiple \"verification passes.\""
metadata: 
  node_type: memory
  type: feedback
  originSessionId: be7bda38-7444-496b-8421-8563a8836e11
  modified: 2026-09-04T11:31:04.676Z
---

Check delivered work thoroughly before calling it done — actually inspect the specific dimensions that were supposed to vary or be correct, not just run automated checks and assume they're sufficient.

**Why:** On the Luis de Minesota water heater SOLID video job (2026-09-03/04), after several "verification passes" that checked audio levels via `volumedetect` and spot-checked a few frames, three real defects still shipped in the final delivered 6 videos: (1) all 6 versions used the identical thumbnail image despite 6 distinct thumbnails having been generated and approved earlier — a build-script variable just wasn't varied per version, (2) BGM was measurably too loud in practice even though the linear volume ratio (0.12 vs VO's 1.0) matched the house-style doc literally, because the raw BGM tracks were mastered ~12dB louder than the raw VO and nobody compared raw source loudness before applying the fixed ratio, (3) the voiceover was cut off at the end because a hardcoded `VO_LEN` constant (23.58s, taken from a transcript's last-word timestamp) was shorter than the actual VO audio file (23.96s, including natural tail decay) — the audio element's `data-duration` truncated it early. User's exact words: "CHECK THE WORK BEFORE DELIVERY! YOU DON'T FOLLOW INSTRUCTIONS BRO! CHECK 10 TIMES BEFORE SUBMITTING!"

**How to apply:** Before declaring a multi-asset deliverable (e.g. N video versions) finished:
- Diff the actual per-version assets against each other (thumbnails, BGM files, footage) to confirm they really differ, not just that the generating code references a per-version variable — a bug can leave one field un-varied.
- When two audio sources are mixed with a fixed gain ratio, first measure each source's own raw loudness (`ffmpeg -af volumedetect`) — don't assume they're mastered to the same reference level. Tune the mix to the actual measured gap, not a ratio pulled from a spec written without knowing the specific tracks' mastering.
- When any duration constant is hardcoded (VO length, total length, etc.) and the source file changes or gets regenerated, re-measure the actual file duration and update the constant — never carry forward a duration derived from something else (like a transcript's last-word end-time) as if it equals the full audio file length.
- "Verification passed" from automated metrics alone is not sufficient — combine it with actually looking at / listening to the specific dimension the user is likely to notice.

Related: [[reference_solid_lessons_db]] — the same incident and fixes are also logged there (category `render-pipeline`) for this project's own SQLite lessons table, which should be queried before render-pipeline work per its own memory.
