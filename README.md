# Still Haven TikTok Draft Video Studio (Next.js + Remotion + FFmpeg)

Production-ready local app shell for generating **reviewable draft vertical MP4 videos** for The Silos at Still Haven.

## Real stack used
- Next.js app shell
- Remotion composition and rendering pipeline
- FFmpeg-compatible H.264 output via Remotion renderer
- Local filesystem asset scanning + local exports
- Manual Trend Lab import (CSV/JSON)
- Approval-gated review workflow

## What is wired now (MVP)
- Dashboard metrics for media counts, draft counts, approval queue, trend imports
- Draft generator for hook/script/caption/overlay + draft video render attempt
- Real-media-first asset selection (`assets/photos`, `assets/video`) with fallback labeling
- Draft sidecar generation for each render:
  - `{draft_name}.json`
  - `{draft_name}_caption.txt`
  - `{draft_name}_script.txt`
- Review queue actions:
  - approve
  - reject
  - duplicate
  - mark produced (approval-gated)
  - export final (approval-gated)
- Manual Trend Lab import from pasted CSV/JSON

## Approval and production guardrails
- No auto-publish
- No TikTok API posting
- No fake live trend scraping
- No auto-final without explicit action
- `ready_to_produce` and `produced` transitions are approval-gated
- `posted` is never automatic

## Required local folders (auto-created)
- `assets/photos`
- `assets/video`
- `assets/logo`
- `assets/music`
- `assets/voice`
- `exports/drafts`
- `exports/final`
- `data/trends`
- `data/projects`

## Windows target path support
Set this env var to write drafts directly to your requested Windows location:

```bash
DRAFT_OUTPUT_DIR=C:\\Users\\Erin0\\OneDrive\\Desktop\\💼 Business & LLC\\Still Haven LLC\\StillHaven_Fresh\\TIKTOK VIDEOS
```

If not set, drafts go to `./exports/drafts`.

## Install
```bash
npm install
```

## Run
```bash
npm run dev
```
Open http://localhost:3000

## Local config
Copy `.env.example` to `.env.local` and set paths if needed.

## End-to-end flow (working path)
1. Start app.
2. Add photos/videos to `assets/photos` and `assets/video`.
3. Generate draft from **Video Generator**.
4. App creates deterministic names: `stillhaven_draft_001.mp4`, etc.
5. Review in queue, approve/reject/revise/duplicate.
6. Export final manually after approval.

## Trend import sample formats
- CSV: `data/trends/sample-trends.csv`
- JSON: `data/trends/sample-trends.json`

## Not connected (explicit)
- TikTok posting APIs
- Live trend scraping
- CapCut/Canva/Descript/ElevenLabs/Runway/Pika/Replicate/Drive adapters (architecture-ready only)
