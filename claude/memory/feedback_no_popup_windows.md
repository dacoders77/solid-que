---
name: feedback-no-popup-windows
description: NEVER let renders/tools pop console windows on the user's screen — run hyperframes via the hidden-console wrapper hf.ps1.
metadata:
  type: feedback
---

User has said "said 1000 times DISABLE THESE POP UPS" (2026-11-28): hyperframes check/render spawn chrome-headless-shell utility processes; launched from Claude's console-less Bash/node they each open a visible Windows Terminal window ("Termination behavior can be configured..." bar, error 0x800700e8 text).

**Why:** It hijacks the user's screen during every render; they've complained repeatedly.
**How to apply:** Never run `npx hyperframes check/render` directly from the Bash tool. Use the PowerShell tool: `& C:\Users\Nextb\Downloads\claude-shit-bb\bin\hf.ps1 -Dir <composition dir> -HfArgs 'render','-o','..\..\..\render\v1.mp4'` (wraps `conhost.exe --headless` + `bin\hf.cmd`, logs to %TEMP%). Same for anything else that spawns console subprocesses (long ffmpeg batches are fine — they don't spawn children).
