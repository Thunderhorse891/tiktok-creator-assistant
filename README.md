# Still Haven TikTok Video Assistant (MVP)

A real local MVP app for **The Silos at Still Haven** to plan, generate, review, and export TikTok content with an explicit approval gate.

## Implementation summary

### Built modules
1. Dashboard
2. Content Library
3. Planner / Calendar
4. Hook Generator
5. Caption Generator
6. Voiceover Script Generator
7. Trend Lab (manual patterns only)

### Approval-gated workflow
- States: `idea -> draft -> review -> approved -> ready to produce -> produced -> posted -> archived`
- No auto-publish, no auto-schedule, no auto-render
- Generated items start unapproved in `draft`
- `ready to produce` requires explicit approval
- `produced` only allowed from `ready to produce`
- `posted` only allowed from `produced`

### Seeded data included
- 34 content ideas
- 20 hooks
- 20 Trend Lab entries
- 15 donor/support CTAs
- 15 peaceful caption options
- 15 founder openings

### Core features
- Content organization by bucket
- Filter by status, audience, role (donor-facing / guest-facing / brand-building), asset type
- Approval toggle per content item
- Visual separation of approved vs unapproved content rows
- Scorecard per generated concept (hook, brand fit, audience fit, trend score, overall score)
- Performance rationale text (non-guaranteed)
- Copy JSON per item
- Export filtered content to JSON/CSV
- Local persistence with `localStorage`

## File structure
- `index.html` — app layout and all MVP sections
- `styles.css` — premium neutral visual system and approval-state styling
- `app.js` — seeded data, state, workflow logic, scoring, generators, filters, exports

## Run instructions
```bash
python3 -m http.server 4173
```
Open `http://localhost:4173`.

## Manual now vs automatable later

### Manual now
- Trend intelligence is manually curated (Trend Lab entries)
- Approval and status transitions are user-managed in UI

### Could be automated later
- Ingest trend datasets from connected providers
- Integrate editorial analytics feedback into scoring weight updates
- Connect scheduler integrations (still user-approved only)
