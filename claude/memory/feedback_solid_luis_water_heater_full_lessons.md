---
name: feedback-solid-luis-water-heater-full-lessons
description: "Full detailed lessons (good and bad) from the Luis de Minesota SOLID water heater job — final approved versions, what worked, and every recurring mistake to check for on future SOLID/HyperFrames jobs."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: be7bda38-7444-496b-8421-8563a8836e11
  modified: 2026-09-06T12:19:42.716Z
---

**Final approved state (2026-09-06):** Versions 3, 4, and 6 are the final approved deliverables for the Luis de Minesota water heater job. Music is good, cuts are good. Animation/motion-graphic treatment is acknowledged as weak but explicitly deferred by the user — not a blocker for delivery, to be revisited later. v1, v2, v5 are not part of the final set.

## What worked — repeat these

1. **BGM sourcing via `SearchSimilarToRecording` anchored on a confirmed-good track.** Once "Breakout" (Damma Beatz) was confirmed excellent, searching similar tracks from the *same solo artist*, filtering out vocals and epic/suspense mood tags, produced 6/6 good tracks in one pass. Default to this method first for future SOLID BGM sourcing — anchor on the last track the user liked, don't start from a generic genre search.
2. **Loudness-normalizing audio to fixed LUFS targets** instead of guessing a volume multiplier. VO ≈ -18 LUFS, BGM bed ≈ -34 LUFS worked well and is what actually fixed cross-version volume consistency after multiple failed multiplier-based attempts (see [[reference_solid_lessons_db]] for the render-pipeline detail).
3. **Frame-and-audio-based verification** — extracting real rendered frames and running `volumedetect`/`silencedetect` on the actual output file — caught real bugs that "looks right in the code" missed every single time it was skipped. Never substitute a code review for this.
4. **Structural word-count mapping for captions.** When a new VO take or script changes word timing, match normalized caption text against the raw ASR word list letter-by-letter (not word-count assumptions) to build the correct per-card timing — this correctly handles ASR tokenization quirks (e.g. "repipe" transcribed as two tokens "re"+"-pipe").

## Recurring mistakes — check for these every time, on every SOLID/HyperFrames job

1. **Duration-from-proxy bug (hit twice on this job).** Never compute a media duration from an ASR transcript's last-word end time — always read the actual audio file's real duration (ffprobe). The transcript always undershoots due to natural tail decay, silently truncating the VO. This bug came back a second time after a code refactor (`loadVoData`) silently dropped the original fix — when refactoring code with a known fix baked in, verify the fix survives the rewrite.
2. **Resize without repositioning.** When a CSS card/node size changes, its inline position offsets AND any connector-line/SVG path coordinates must be recomputed together — resizing only the class leaves the diagram visually misaligned even though "the code changed."
3. **gpt-image-2 aspect ratio.** Prompt text alone does not control output dimensions — must explicitly set `custom_width`/`custom_height` (and `aspect_ratio`) as model parameters via `creative_update_node`/`creative_get_model_schema`, or it silently defaults to 16:9 regardless of what the prompt says.
4. **BGM genre overcorrection.** A rejected track is feedback on *that specific track*, not the whole genre/mood family — don't swap to a different genre direction on one data point. Wait for a reference track or ask what specifically was wrong before resourcing in a new direction.
5. **2x-speed filter math.** When re-extracting a footage segment through a filter chain containing `setpts=0.5*PTS`, the ffmpeg `-t` source-trim value must be 2× the desired final on-screen duration, or the clip comes out half-length and desyncs the whole reel downstream. Always verify the actual output file duration with ffprobe after any such re-extraction.
6. **Un-varied per-version fields.** When N versions are supposed to differ on some dimension (thumbnails, BGM, VO), actually diff the generated files against each other before delivery — a build-script bug can leave one field pointing at the same asset for every version despite the code looking parameterized per-version.
7. **Platform tool bugs are real and not fixable by reformatting.** If a status/retrieval tool fails identically regardless of input reformatting, across multiple unrelated flows and even brand-new generations, it's a platform-side outage (one lasted ~24h on this job) — stop trying to reformat the request and just retry periodically instead of burning turns/money on workarounds or regenerating paid content hoping for a different result.

## Process directive

Query the project's lessons DB (see [[reference_solid_lessons_db]]) *and* this memory note before starting render-pipeline, audio-mixing, image-generation, or motion-graphics work on any future SOLID job — not just the category that seems narrowly relevant to the immediate step. These bugs recur across categories within the same job when not actively checked against a list.
