---
name: verify-against-live-doc
description: "Never invent, assume, or copy an unstated value from precedent/code. Reload the actual instructions and verify real output against them before declaring anything finished."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 18e3c041-67f6-499e-8a18-2128bf71d86b
  modified: 2026-08-13T11:30:31.288Z
---

**Do not invent, assume, guess, or copy a value that isn't explicitly written in the instructions or the current prompt.** This is an overall-approach rule, not a captions-specific or SOLID-specific one.

Before submitting any work as finished:
1. Go back to the actual source instructions (the live doc, not a cached local copy — cached copies go stale) and reload/re-read them in full.
2. Verify the real output against every requirement — not against the code, not against what a previous project did.
3. If something isn't written in the instructions and isn't in the current prompt, ask instead of filling the gap yourself.

**Why:** On `jamaican-smoker`, I repeatedly substituted precedent for verification — copied a sibling project's cached docx and build pattern instead of reading the live house-style doc myself (missed the caption sweep-fill spec entirely), skipped the 2x-speed-cuts requirement because no prior project's code had it, and invented outro CTA wording from a prior project's build instead of the doc's actual stated default ("Follow now."). Each time, the user had to catch it by pasting the actual doc section at me. The user was explicit this is about the overall working method, not any one fix.

**How to apply:** Before calling any deliverable done — video render, code change, document, anything with a written spec behind it — reload the actual spec/instructions fresh, check output against it point by point, and treat "a previous instance did it this way" as zero evidence of correctness. Flag gaps and ask rather than inventing plausible-sounding values.
