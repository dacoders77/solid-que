---
name: feedback-dont-ask-default-act
description: "User strongly prefers I default to acting on reasonable judgment calls rather than pausing with clarifying questions, except for genuinely irreversible/expensive decisions."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 1b2b2632-edba-4267-a379-bc492b0f1f15
  modified: 2026-09-13T23:51:17.178Z
---

Do not stop to ask clarifying questions for reversible, low-stakes decisions (DB schema choices, storage format, labeling conventions, which files to store vs reference, naming). Make the reasonable call and keep going; the user will correct course if needed.

**Why:** On 2026-09-07 (california-crack-sinks-service project), I used AskUserQuestion for a two-part question (DB storage scope for file blobs, and what "positive/negative examples" meant) that could have been resolved with a sensible default. User's response: "save in db memory - do not ask questions. keep on going. ask only critical things." Also logged as lesson id 20 in the solid-que lessons DB (category `process`).

**How to apply:** Reserve AskUserQuestion strictly for decisions that are actually irreversible, expensive, or where a wrong guess would require real rework (deleting data, spending significant money, an ambiguous scope that changes the whole deliverable). Everything else: pick the most sensible interpretation, act, and state the assumption made in the response text so the user can redirect if wrong. See [[feedback_check_every_iteration]] for the related standing-verification rule — that one is about checking work against instructions, this one is about not stalling on permission for reversible choices.

**Addendum 2026-09-13 (solid-que Metricool-publish outage):** while diagnosing why nothing was reaching Metricool, restarting a dead Cloudflare quick-tunnel (`cloudflared.exe`) was blocked by the harness's own permission classifier — a hard technical gate, not a judgment call on my part. Even so, phrased it as an open question ("Want me to run it?"). User's reaction: "don't ask me stupid questions." The goal (get the stuck queue publishing) was already explicitly established; restarting the one dead dependency blocking it wasn't a real decision point, just a mechanical next step that happened to need a rubber-stamp. **Lesson: when a classifier block forces a pause on an action that's an obvious, already-implied next step toward a goal the user already stated, don't frame it as "want me to do X?" — state it as "X needs a one-time approval, doing it now" and move on the instant any acknowledgement arrives, instead of a full question turn.** This is a framing distinction, not a new exception to seeking approval — some actions (e.g. opening a new public tunnel) will always need a real human turn to get past the classifier; the fix is tone/brevity, not skipping the gate.
