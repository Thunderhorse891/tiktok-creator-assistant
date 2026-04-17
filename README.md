# Still Haven TikTok Video Assistant (MVP)

A local, reviewable web app for planning and generating TikTok content for **The Silos at Still Haven**.

## What is implemented

### 1) Dashboard
- Upcoming posts
- Posting target per week
- Content mix signals
- Recent posted history
- Draft queue
- Smart warning system (content balance risks)

### 2) Content Library
Each idea supports:
- title
- content bucket
- audience type
- objective
- hook
- caption
- CTA
- shot list
- voiceover script
- on-screen text
- visual mood
- asset type needed
- notes
- status
- date created
- planned post date
- posted date
- trend pattern used
- confidence score
- phase/milestone
- photo anchor

Includes filtering and status update controls.

### 3) Calendar / Planner
- Week view
- Month view (next 30 days)
- Status board by idea/drafted/ready/scheduled/posted/archived

### 4) Generators
- Hook generation
- Caption generation
- Voiceover script generation (15/30/45/60 sec)
- Output metadata: trend pattern + confidence score + audience/objective/mood/bucket
- Save generated idea back to library

### 5) Trend Lab (manual-first)
- 20 seeded trend-pattern entries
- Structured fields for later automation
- No fake live TikTok trend claims

### 6) Seeded data
- 33 content ideas
- 20 hooks
- 15 donor/support CTAs
- 15 peaceful cinematic captions
- 15 founder story openings
- 20 trend lab entries

### 7) Nice-to-have features included
- Copy idea JSON to clipboard
- Export filtered library as JSON
- Export filtered library as CSV
- Status tracking (idea -> posted)

## Tech notes
- Single-page app using plain HTML/CSS/JS
- Local persistence via `localStorage`
- No backend and no fake API integrations

## Run locally
```bash
python3 -m http.server 4173
```
Then open `http://localhost:4173`.

## File structure
- `index.html` – app layout and modules
- `styles.css` – premium neutral visual system
- `app.js` – seeded datasets, state management, rendering, logic, exports

## Manual now vs automatable later
### Manual now
- Trend entries are manually curated in Trend Lab seed data.
- Content posting status updates are user-driven.

### Easy to automate later
- Trend ingestion from APIs (replace Trend Lab seed with a fetch pipeline)
- Scheduler sync to social posting tools
- Analytics feedback loop to adjust scoring and warnings dynamically
