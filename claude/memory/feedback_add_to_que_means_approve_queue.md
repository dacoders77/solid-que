---
name: feedback-add-to-que-means-approve-queue
description: "Add to the que" = ingest into the APPROVE queue (pending_review) only — never auto-approve or push to Metricool in the same step.
metadata:
  type: feedback
---

User 2026-11-30: "Next time add to approve que not to the publish que directly" (after I ingested #88, called /approve and pushed to Metricool in one go).

**Why:** The user reviews and approves every video in the solid-que app themselves.
**How to apply:** On "add to que": POST /api/videos/ingest only, leave pending_review. Move to schedule/Metricool only when the user approves in the app or explicitly says approve/schedule/post. Lessons DB #77. Related: [[feedback_solid_que_app_usage]].
