---
name: feedback-no-asr-setup
description: Never propose installing whisper.cpp/ASR from scratch — a prebuilt whisper-cli.exe + models are already cached locally; use those directly instead
metadata: 
  node_type: memory
  type: feedback
  originSessionId: fe3bdf09-e094-4f2b-89e4-914df24c5ab6
  modified: 2026-08-05T11:15:06.114Z
---

Do not propose or attempt to build/install whisper.cpp from source (cmake/gcc toolchain) — that's not viable here and the user finds repeated install prompts extremely annoying (recurring complaint across multiple sessions: "you downloaded and asked about whisper 50 times"). TWO working transcription paths already exist on this machine with zero setup — check for these FIRST, before saying transcription isn't available or proposing any install:

**Option A — faster-whisper (Python, confirmed working 2026-08-05):**
```python
from faster_whisper import WhisperModel
model = WhisperModel('small.en', device='cpu', compute_type='int8')
segments, info = model.transcribe('<audio_or_video_path>')
text = ' '.join(seg.text.strip() for seg in segments)
```
Models cached at `C:\Users\Nextb\.cache\huggingface\hub\models--Systran--faster-whisper-*`. Verify with `python -c "import faster_whisper"` — if that succeeds, this path works, use it directly.

**Option B — whisper-cli.exe binary:**
- Binary: `C:\Users\Nextb\AppData\Local\Temp\claude\whispercpp\extracted-x64\Release\whisper-cli.exe`
- Model: `C:\Users\Nextb\.cache\hyperframes\whisper\models\ggml-small.en.bin`
- Run: `whisper-cli.exe -m <model> -f <audio> -oj -of <output_basename>` (produces `<output_basename>.json`)

The `hyperframes transcribe` CLI and `media-use` skill's `scripts/transcribe.mjs` (Parakeet-first, whisper fallback) both fail on this Windows box — Parakeet requires Apple Silicon/MLX (not available on Windows at all) and their whisper fallback tries to auto-provision whisper.cpp via cmake build, which isn't available. Skip those wrappers entirely.

**Why:** User has said this multiple times now, getting more frustrated each time it recurs. The actual complaint is Claude proposing a fresh install/build or claiming "no transcription available" instead of checking what's already on disk.

**How to apply:** Before ANY statement that transcription isn't possible, or any proposal to install/build ASR tooling: (1) try `python -c "import faster_whisper"`, (2) check the whisper-cli.exe/model paths above. Use whichever works, no confirmation needed, no build step. Only ask the user for the line directly if BOTH are genuinely missing/broken.
