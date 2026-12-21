---
name: reference-solid-drive-instructions
description: "Where the live SOLID trade-video house-style spec and prompt docs live in Google Drive — always reload from here, never trust a cached copy."
metadata: 
  node_type: memory
  type: reference
  originSessionId: 88c6f879-d6ed-4d79-97fd-bf52c793daff
  modified: 2026-09-12T22:47:12.021Z
---

The canonical SOLID trade-video instructions live in a Google Drive folder ("Solid ver 1file"): https://drive.google.com/drive/folders/1E_hW4QensJnW4lF66jU_ju7otv4neWdk

Folder contents (each a Google Doc, publicly link-viewable — no sign-in needed; fetch text via `https://docs.google.com/document/d/<id>/export?format=txt`):
- **Solid. Claude desk app. Trade vids instructions** (doc id `1DjdJh5619QCNHPpat6lQASOSvWfzDMn1qWYsSUCwnts`) — the main house-style spec: framework, folder structure, brand palette/typography/captions, delivery specs, editing rules, music/voice sourcing (ElevenLabs voice "Steven", id `eFUBT0CZMvZNnvVEvoQ8`, speed 1.15 / stability 0.72 / similarity 0.30 / style 0.30), thumbnail workflow, and the mandatory "never invent, always reload live" verification clause. This is the doc [[feedback_verify_against_live_doc]] refers to.
- **Solid. Claude desk app. Connectors, APIs, MCPs** (doc id `1S2NbvVP1Un-LIYw7MuRm3oszi3g_qmNMxXarjasyTJA`) — currently empty as of 2026-09-01.
- **Solid. Description & title. promt for claude desk** (doc id `19u4pFxWPHuUUzb7tU5yjTEzdgfi_3Mhx0i4Qa3-M3-E`) — prompt for generating the social title+story text from job details (emoji-led hook title + ≤600-char first-person story).
- **!Thumbnail prompt. Black bg, photo on top** (doc id `1Qobqs6pfDsqQjE-XcZpeeDCjgi7XwOgD_JQkI1PYnFg`) — gpt-image-2 thumbnail prompt: 1080x1920, face close-up photo top 60%, black banner bottom 40% with title text, logo top-left.
- **!thumbnails prompt for canva / gpt-image-2. Illustration** (doc id `12V2J0HZlmyz4Wk1fEvskWBDD9zMfmhEObDpHU-VlNJI`) — flat-vector illustration thumbnail variant (Canva + gpt-image-2, 4 images each), gradient bg, no photorealism.

**Why:** The main instructions doc changes over time (verified 19KB/22KB as of 2026-09-01) and the spec itself says never trust a cached copy.
**How to apply:** At the start of any new SOLID trade-video project, re-fetch all these docs fresh via the export?format=txt trick (Google Docs Editor doesn't expose body text to normal DOM/text-extraction tools — must use the export endpoint via fetch in page JS context, or `computer`/screenshots as fallback for docs with non-text content like smart chips).

**CORRECTED 2026-09-12 (was wrong below for 11 days):** The actual canonical video-outro logo is the ROUND BADGE at `C:\Users\Nextb\Downloads\Claude-shit\maksim-ii\md\logo.png` (circular black/red ring, water-drop + plug + lightning-bolt icons across the top, chrome "SOLID" wordmark banner, crossed red pipe-wrench + silver pliers at the bottom, "PLUMBING & ELECTRICAL" curved along the bottom ring) — opened and confirmed this is what's actually in that file, and it's also what's already sitting as `work-files/assets/logo.png` in nearly every prior approved project (luis-water-heater, batu-casa-shower, butan-sink, california-crack-sinks-service, ev-pan, jamaican-smoker, ozdal-light, raisa-cld, sergey-banya-sauna, water-heater-drain). Copy THIS file into each new project's `/work-files/assets/logo.png`. Full standing spec (asset + GSAP animation + SFX) saved to the lessons DB, category `render-pipeline`, see [[reference_solid_lessons_db]].

The flat horizontal wordmark below (`cropped-SOLID-logo-with-word-TRANS-170x63-WP.png`, live on solid305.com) is a REAL but DIFFERENT asset — it's the website header logo and belongs top-left on thumbnails per the thumbnail doc. **Never use it for the video outro** — swapping it in for the round badge was a live mistake this session (user: "where is the round logo at the end?", "do not invent shit") caused by assuming the round badge was an agent error without checking prior approved projects first. Original (wrong) note below, kept for context only: ~~Canonical logo source referenced in the thumbnail doc: `https://www.solid305.com/wp-content/uploads/2026/05/cropped-SOLID-logo-with-word-TRANS-170x63-WP.png` (metallic gray SOLID, red drop in the O, red lightning bolt, "PLUMBING & ELECTRICAL" subline). A local copy was also found at `C:\Users\Nextb\Downloads\Claude-shit\maksim-ii\md\logo.png`~~ — that last claim was false, md/logo.png has always been the round badge, not this wordmark.
