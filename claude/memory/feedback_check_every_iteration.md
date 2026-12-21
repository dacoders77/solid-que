---
name: feedback-check-every-iteration
description: "Standing rule: verify every action against loaded instructions and the lessons DB on every single iteration, not just at job start or final delivery."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: be7bda38-7444-496b-8421-8563a8836e11
  modified: 2026-09-06T13:08:03.591Z
---

On every single iteration/step of a task — not just at the start or at final delivery — verify and check the planned action against (1) the currently loaded instructions/spec and (2) the full project lessons DB (see [[reference_solid_lessons_db]]) BEFORE saying something is done, delivering an output, or performing an action (calling an app API, rendering, generating an asset, etc.).

**Why:** Repeated mistakes on the SOLID/solid-que work came from checking against instructions/memory only at the start of a job or as a final delivery gate, not at each step. This let an already-corrected mistake (auto-approving/scheduling ingested videos instead of leaving them in the pending-review/approve queue, see [[feedback_solid_que_app_usage]]) recur. User's exact words: "on each and single iteration verefiy and chek everithing against the instructions and your db memory / do not say, deliver or peroform any actions without checking against db memory and loaded instructions."

**How to apply:** Before each say/deliver/act step in a multi-step task — not only the final one — pause and cross-check: does this match the loaded spec doc? Does this match a rule already recorded in the lessons DB or in feedback/project memory files? If a relevant lesson exists, apply it before acting, not after the user points out the repeat.
