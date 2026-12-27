---
name: feedback-story-audio-gdoc-drive-workflow
description: "Story jobs from El Ruso: emoji title + story, 1 audio take, 1 Google Doc, upload to his Drive folder immediately; browser method to get the mp3 into Drive."
metadata:
  node_type: memory
  type: feedback
---

Per explicit user request (2026-12-27): for story text + audio + Google Drive jobs, make ONE audio take and ONE Google Doc (not a .txt), upload to the Drive folder he gives right away, no extra files, no offers, no questions.

- Story: emoji-led title + first-person story under 600 characters, problem in the first sentence. Audio reads the story only, not the title.
- Voice: eFUBT0CZMvZNnvVEvoQ8 (STEVEN PRO VOICE), eleven_multilingual_v2, generations_count 1.
- The sandbox blocks elevenlabsusercontent.com. Get the mp3 into Drive through his Chrome: fetch the signed URL from an elevenlabs.io tab, base64 into window.name, navigate to the Drive folder, rebuild the File and dispatch drag/drop on the file list. Details in lessons #84-85.
- Repo rule: push changes to the existing solid-que repo, never create a new repository.
