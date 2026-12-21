---
name: feedback_positive_2026_12_21
description: "Approved patterns from 2026-12-20/21 — real-kitchen AI shots + single-speaker Veo lip sync, natural VO rewrite, review-screenshot video, solid-que UI tweaks, finished-render batch ingest. Lessons DB rows 79-83."
metadata:
  node_type: memory
  type: feedback
  originSessionId: 638ab933-085f-42db-a521-f02b1a11772a
  modified: 2026-12-21T12:02:20.581Z
---

The user approved these on 2026-12-20 and 2026-12-21. Full details are in lessons DB rows #79 to #83.

- **Kitchen explainer (#79).** "Excellent. Keep everything." Build the AI shots from real job-site frames used as gpt-image-2 references. Draw the grinder cut subtle and slightly wavy. For lip sync, use a Veo clip where only one person speaks; dubbing TTS over a two-speaker Veo clip failed.
- **Boca VO (#80).** Rewrite the user's story in a natural contractor voice instead of echoing their words. v1 was called "ridiculous"; v2 was approved and posted.
- **Review video (#81).** A Google review screenshot plus music: brand background, "Real 5-star review" header, pulsing stars, gentle push-in, logo outro. Posted as is.
- **solid-que UI (#82).** "Good." The pending card title links to `/video/:id`, with no extra Edit button. The schedule has a sticky 12h Time column.
- **Finished-render batch (#83).** For an editor's renders, the title and full description come from the folder's `!text` doc. No transcription, no captions. Ingest as pending_review only.

**Why:** these were confirmed good, so reuse them by default.
**How to apply:** start from these patterns on similar jobs. Related: [[feedback_vo_story_recipe_approved]], [[reference_solid_lessons_db]], [[feedback_add_to_que_means_approve_queue]].
