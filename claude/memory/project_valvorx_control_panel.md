---
name: project-valvorx-control-panel
description: SOLID job Valvorx (Alex Chumachenko/BWI) — 3D-modeling/control-panel planning video; v1 rendered + ingested to solid-que id 85 (pending_review) 2026-11-26.
metadata:
  node_type: memory
  type: project
  originSessionId: 638ab933-085f-42db-a521-f02b1a11772a
  modified: 2026-11-26T12:46:37.265Z
---

Job folder: `D:\!jobs-moved\Alex Chumachenko (BWI)\182-vidz\Valvorx` (Drive folder 17nwuGLCKY5zKwqJVNGpffvTfYHTXy2tc). Footage 1-4.mp4 = screen recordings (1 Valvorx actuated valve 3D, 2 wiring schematic, 3 control-panel UI + wire list, 4 Phoenix relay 3D). `voice.mp4` (was PXL_...mp4 before Drive rename) = shaky phone video of laptop; user said "use voice video as voice over" → only its AUDIO is the VO (client's own voice, not ElevenLabs). `content.mp3` + `!voice` gdoc = older ElevenLabs-style script, NOT used.

Working project: `C:\Users\Nextb\Downloads\claude-shit-bb\valvorx-control-panel` (build via `work-files/build.py [bgm-file]`, regenerates reel + composition). v1 BGM = high-tech.mp3 (Lennon-Hutton-style, from shao-lin job) as a default; 4 BGM previews were sent but user never picked. Opening 1s hold = footage frame (clip 1 @6s), NOT a generated thumbnail — user said "do not generate thumb nails, just use one of the frames" (lesson id 73). 12 gpt-image-2 thumbs generated before that remain unused.

**How to apply:** if asked for new versions, follow spec 5.2 (different opener/sequence/BGM); swap BGM by re-running build.py with another file from work-files/assets/bgm. Related: [[reference_solid_lessons_db]], [[reference_solid_que_metricool_playbook]].

**IG collaborator (2026-11-26):** user asked to tag @buildwiseinvestments (= BWI client) as Instagram collaborator on #85. Stored in the `videos.ig_collaborators` column (comma-separated usernames; ingest accepts `ig_collaborators`; shown on the /video/:id page), read by the solid-que-metricool-publish scheduled task (SKILL.md step 5 instagramData.collaborators). Future BWI videos: pass ig_collaborators at ingest.
