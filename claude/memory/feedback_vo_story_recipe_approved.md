---
name: feedback_vo_story_recipe_approved
description: "APPROVED 2026-12-20 recipe for SOLID VO-story videos (ElevenLabs voice + phone clips + graphics + dog cutaways) — moen-shower-offset v1, user said \"Good\"."
metadata:
  node_type: memory
  type: feedback
  originSessionId: 638ab933-085f-42db-a521-f02b1a11772a
  modified: 2026-12-20T14:56:22.023Z
---

User approved moen-shower-offset v1 ("Good", 2026-12-20) on the first render. Repeat this recipe when the user tells a job story in chat and sends clips:

- Write a tight first-person ~30s script from their story. Generate it with ElevenLabs `eleven_multilingual_v2`, voice `eFUBT0CZMvZNnvVEvoQ8` (STEVEN PRO VOICE), speed 1.15, stability 0.72, similarity 0.3, style 0.3, speaker boost on. Send the mp3 for a listen first.
- Use ElevenLabs' returned word timestamps for the captions; no whisper needed.
- Loudnorm the VO to I=-15, TP=-2. BGM is `high-tech.mp3` at 0.05, raised to 0.2 for the outro.
- Cut one reel segment per VO phrase. Two black-radial graphics on the abstract beats: an X-list and a simple diagram.
- Dog/pet cutaways on the twist line and the final verdict line went over well.
- Open on a 1s still of the finished result. Use the Batu caption style. Logo outro with "Follow now."
- Send a <30 MB web copy; the full render is over the phone upload limit.

**Why:** first-try approval; the user also explicitly asked for the dog footage.
**How to apply:** default template for VO-driven job videos. Template file is `claude-shit-bb/moen-shower-offset/work-files/build.py`; full details in lessons DB #78. Related: [[reference_solid_lessons_db]], [[feedback_no_popup_windows]].
